import { PasswordHasher } from '@nestjs/authentication';
import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { InMemoryMailTransport, MailTransport } from '@nestjs/mail';
import { Test, type TestingModule } from '@nestjs/testing';
import { waitUntil } from '@vercel/functions';
import { createHash } from 'node:crypto';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { DatabaseService } from '../src/database/database.service.js';

vi.mock('@vercel/functions', () => ({ waitUntil: vi.fn() }));

describe('Password reset', () => {
  const user = {
    id: 'user-1',
    email: 'jamie@example.test',
    password: 'stored-hash',
  };
  const mailbox = new InMemoryMailTransport();
  const consumeToken = vi.fn();
  const database = {
    user: { findUnique: vi.fn(), update: vi.fn(), updateMany: vi.fn() },
    authSession: { findMany: vi.fn(), deleteMany: vi.fn() },
    emailVerification: { create: vi.fn(), deleteMany: vi.fn() },
    $transaction: (operations: Promise<unknown>[]) => Promise.all(operations),
    $executeRaw: vi.fn(),
    $queryRaw: consumeToken,
  };
  let module: TestingModule;
  let app: INestApplication;

  beforeEach(async () => {
    vi.resetAllMocks();
    vi.stubEnv('EMAIL_VERIFICATION_API_ORIGIN', 'https://api.example.test');
    mailbox.clear();
    database.user.findUnique.mockImplementation(
      async ({ where }: { where: { email: string } }) =>
        where.email === user.email ? user : null,
    );
    database.user.updateMany.mockResolvedValue({ count: 1 });
    database.authSession.findMany.mockResolvedValue([]);
    module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(DatabaseService)
      .useValue(database)
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app?.close();
    vi.unstubAllEnvs();
  });

  async function requestLink() {
    await request(app.getHttpServer())
      .post('/api/auth/password/forgot')
      .send({ email: 'Jamie@example.test' })
      .expect(202, '');
    await vi.mocked(waitUntil).mock.lastCall?.[0];

    const path = '/api/auth/password/reset';
    const link = mailbox.assertSent({ to: user.email }).link(path);
    const token = link.searchParams.get('token')!;
    const { data } = database.emailVerification.create.mock.calls[0][0];
    return { data, token, path };
  }

  it('returns the same response for unknown and rate-limited accounts', async () => {
    database.user.updateMany.mockResolvedValueOnce({ count: 0 });
    for (const email of ['unknown@example.test', user.email]) {
      await request(app.getHttpServer())
        .post('/api/auth/password/forgot')
        .send({ email })
        .expect(202, '');
      await vi.mocked(waitUntil).mock.lastCall?.[0];
    }
    expect(mailbox.mails).toHaveLength(0);
    expect(database.emailVerification.create).not.toHaveBeenCalled();
  });

  it('renders the form, changes the password once, and revokes sessions', async () => {
    const { data, token, path } = await requestLink();
    expect(data).toMatchObject({
      purpose: 'password-reset',
      userId: user.id,
      tokenHash: createHash('sha256').update(token).digest('base64url'),
    });
    expect(data.expiresAt.getTime() - data.sentAt.getTime()).toBe(3_600_000);
    await request(app.getHttpServer())
      .get(path)
      .query({ token })
      .expect('Content-Type', /html/)
      .expect('Referrer-Policy', 'no-referrer')
      .expect(200, /autocomplete="new-password"/);
    expect(database.user.findUnique.mock.calls).toEqual([
      [{ where: { email: user.email } }],
      [{ where: { email: user.email } }],
    ]);
    expect(consumeToken).not.toHaveBeenCalled();

    await request(app.getHttpServer())
      .post(path)
      .send({ token, password: 'short' })
      .expect(400);
    expect(consumeToken).not.toHaveBeenCalled();

    consumeToken.mockResolvedValueOnce([data]).mockResolvedValueOnce([]);
    const password = 'a new password';
    const result = await request(app.getHttpServer())
      .post(path)
      .type('form')
      .send({ token, password: ` ${password} ` })
      .expect('Content-Type', /html/)
      .expect(200, /Password reset/);
    expect(result.headers['set-cookie']).toBeUndefined();
    const passwordUpdate = database.user.update.mock.calls[0][0];
    expect(passwordUpdate.where).toEqual({ id: user.id });
    await expect(
      module.get(PasswordHasher).verify(password, passwordUpdate.data.password),
    ).resolves.toBe(true);
    expect(database.authSession.deleteMany).toHaveBeenCalledWith({
      where: { userId: user.id },
    });
    expect(database.user.updateMany).toHaveBeenLastCalledWith({
      where: { id: user.id, email: user.email, emailVerifiedAt: null },
      data: { emailVerifiedAt: expect.any(Date) },
    });
    await request(app.getHttpServer())
      .post(path)
      .send({ token, password })
      .expect(400);
  });
});
