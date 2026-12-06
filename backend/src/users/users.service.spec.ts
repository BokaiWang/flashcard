import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  const user = {
    create: vi.fn(),
    findUnique: vi.fn(),
    findUniqueOrThrow: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };
  const emailVerification = { updateMany: vi.fn() };
  const transaction = { user, emailVerification };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: DatabaseService,
          useValue: {
            user,
            $transaction: (run: (client: typeof transaction) => unknown) =>
              run(transaction),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('omits the password from all account-facing query results', async () => {
    const profile = {
      firstName: 'Jamie',
      lastName: 'Taylor',
      email: 'jamie@example.test',
    };

    await service.create({ ...profile, password: 'stored-hash' });
    await service.findOneById('user-1');
    await service.update('user-1', { firstName: profile.firstName });
    await service.remove('user-1');

    for (const query of [
      user.create,
      user.findUnique,
      user.update,
      user.delete,
    ]) {
      expect(query).toHaveBeenCalledWith(
        expect.objectContaining({ omit: { password: true } }),
      );
    }
  });

  it('normalizes email when creating or looking up an account', async () => {
    const email = ' Jamie@EXAMPLE.test ';
    await service.create({
      firstName: 'Jamie',
      lastName: 'Taylor',
      email,
      password: 'stored-hash',
    });
    await service.findOneByEmail(email);

    expect(user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ email: 'jamie@example.test' }),
      }),
    );
    expect(user.findUnique).toHaveBeenCalledWith({
      where: { email: 'jamie@example.test' },
    });
  });

  it('clears verification and expires outstanding links when the email changes', async () => {
    user.findUniqueOrThrow.mockResolvedValue({ email: 'old@example.test' });

    await service.update('user-1', { email: 'New@EXAMPLE.test' });

    expect(user.update).toHaveBeenCalledWith({
      where: { id: 'user-1', email: 'old@example.test' },
      data: { email: 'new@example.test', emailVerifiedAt: null },
      omit: { password: true },
    });
    expect(emailVerification.updateMany).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      data: { expiresAt: expect.any(Date) },
    });
  });

  it('keeps verification when a profile edit repeats the same email', async () => {
    user.findUniqueOrThrow.mockResolvedValue({ email: 'same@example.test' });

    await service.update('user-1', {
      email: 'Same@EXAMPLE.test',
      firstName: 'Jamie',
    });

    expect(user.update).toHaveBeenCalledWith({
      where: { id: 'user-1', email: 'same@example.test' },
      data: { firstName: 'Jamie' },
      omit: { password: true },
    });
    expect(emailVerification.updateMany).not.toHaveBeenCalled();
  });
});
