import { PasswordHasher } from '@nestjs/authentication';
import { InMemoryMailTransport, MailTransport } from '@nestjs/mail';
import { Test, type TestingModule } from '@nestjs/testing';
import { createHash } from 'node:crypto';
import { AppModule } from '../app.module.js';
import { DatabaseService } from '../database/database.service.js';
import { EmailVerificationController } from './email-verification.controller.js';
import { EmailVerificationRequests } from './email-verification-requests.service.js';

describe('Email verification', () => {
  const now = new Date('2026-12-03T10:00:00Z');
  const user = { id: 'user-1', email: 'jamie@example.test' };
  const password = 'example-password';
  const mailbox = new InMemoryMailTransport();
  const database = {
    user: { findUnique: vi.fn(), updateMany: vi.fn() },
    emailVerification: { create: vi.fn(), deleteMany: vi.fn() },
    $transaction: vi.fn((operations: Promise<unknown>[]) =>
      Promise.all(operations),
    ),
    $executeRaw: vi.fn(),
    $queryRaw: vi.fn(),
  };
  let module: TestingModule;
  let controller: EmailVerificationController;

  beforeEach(async () => {
    vi.clearAllMocks();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(now);
    vi.stubEnv('EMAIL_VERIFICATION_API_ORIGIN', 'https://api.example.test');
    mailbox.clear();
    database.user.findUnique.mockResolvedValue({
      ...user,
      emailVerifiedAt: null,
    });
    database.user.updateMany.mockResolvedValue({ count: 1 });
    module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(DatabaseService)
      .useValue(database)
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    await module.init();
    controller = module.get(EmailVerificationController);
  });

  afterEach(async () => {
    await module?.close();
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it('sends a Nest-generated link and stores only its digest', async () => {
    await controller.resend(user);

    const link = mailbox
      .assertSent({ to: user.email })
      .link('/api/auth/verify-email');
    const token = link.searchParams.get('token')!;
    expect(link.origin).toBe('https://api.example.test');
    expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(database.emailVerification.create).toHaveBeenCalledWith({
      data: {
        email: user.email,
        userId: user.id,
        purpose: 'email-verification',
        tokenHash: createHash('sha256').update(token).digest('base64url'),
        sentAt: now,
        expiresAt: new Date('2026-12-04T10:00:00Z'),
      },
    });
  });

  it('rate limits another email during the cooldown', async () => {
    database.user.updateMany.mockResolvedValueOnce({ count: 0 });

    await expect(controller.resend(user)).rejects.toMatchObject({
      status: 429,
    });
    expect(mailbox.mails).toHaveLength(0);
    expect(database.emailVerification.create).not.toHaveBeenCalled();
  });

  it('allows the first resend immediately after the initial send', async () => {
    await module
      .get(EmailVerificationRequests)
      .send(user.id, { initial: true });
    expect(database.user.updateMany).not.toHaveBeenCalled();

    await controller.resend(user);

    expect(database.user.updateMany).toHaveBeenCalledTimes(1);
    expect(mailbox.mails).toHaveLength(2);
  });

  it('resends a link before sign-in when the password is correct', async () => {
    database.user.findUnique.mockResolvedValueOnce({
      ...user,
      emailVerifiedAt: null,
      password: await module.get(PasswordHasher).hash(password),
    });

    await controller.resendWithPassword({ email: user.email, password });

    expect(
      mailbox.assertSent({ to: user.email }).link('/api/auth/verify-email'),
    ).toBeInstanceOf(URL);
  });

  it('does not resend when the password is incorrect', async () => {
    database.user.findUnique.mockResolvedValueOnce({
      ...user,
      emailVerifiedAt: null,
      password: await module.get(PasswordHasher).hash(password),
    });

    await expect(
      controller.resendWithPassword({
        email: user.email,
        password: 'incorrect',
      }),
    ).rejects.toMatchObject({ status: 404 });
    expect(mailbox.mails).toHaveLength(0);
    expect(database.user.updateMany).not.toHaveBeenCalled();
  });

  it('renders the confirmation without consuming the link and verifies it once on POST', async () => {
    await controller.resend(user);
    const token = mailbox
      .assertSent({ to: user.email })
      .link('/api/auth/verify-email')
      .searchParams.get('token')!;
    const { data } = database.emailVerification.create.mock.calls[0][0];
    database.$queryRaw
      .mockResolvedValueOnce([{ ...data, fingerprint: null }])
      .mockResolvedValueOnce([]);
    database.user.updateMany.mockClear();

    const page = await controller.confirmation({ token });
    expect(page).toContain(token);
    expect(database.$queryRaw).not.toHaveBeenCalled();

    await expect(controller.verify({ token })).resolves.toContain(
      'Email verified',
    );
    await expect(controller.verify({ token })).rejects.toMatchObject({
      status: 400,
    });
    expect(database.user.updateMany).toHaveBeenCalledExactlyOnceWith({
      where: { id: user.id, email: user.email, emailVerifiedAt: null },
      data: { emailVerifiedAt: now },
    });
    expect(database.$queryRaw).toHaveBeenCalledWith(
      expect.any(Array),
      data.tokenHash,
      'email-verification',
    );
  });

  it('rejects an expired link without updating the account', async () => {
    database.$queryRaw.mockResolvedValueOnce([
      {
        userId: user.id,
        email: user.email,
        sentAt: new Date('2026-12-02T10:00:00Z'),
        expiresAt: now,
        fingerprint: null,
      },
    ]);

    await expect(
      controller.verify({ token: 'a'.repeat(43) }),
    ).rejects.toMatchObject({
      status: 400,
    });
    expect(database.user.updateMany).not.toHaveBeenCalled();
  });

  it('restores the link if marking the address verified fails', async () => {
    await controller.resend(user);
    const token = mailbox
      .assertSent({ to: user.email })
      .link('/api/auth/verify-email')
      .searchParams.get('token')!;
    const { data } = database.emailVerification.create.mock.calls[0][0];
    database.$queryRaw.mockResolvedValue([{ ...data, fingerprint: null }]);
    const failure = new Error('Database temporarily unavailable');
    database.user.updateMany.mockRejectedValueOnce(failure);

    await expect(controller.verify({ token })).rejects.toBe(failure);
    expect(database.emailVerification.create).toHaveBeenCalledTimes(2);
    expect(database.emailVerification.create).toHaveBeenLastCalledWith({
      data,
    });
    await expect(controller.verify({ token })).resolves.toContain(
      'Email verified',
    );
  });
});
