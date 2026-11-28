import { AuthenticationStorage } from '@nestjs/authentication';
import { Test } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { PrismaSessionStore } from './prisma-session.store.js';

describe('PrismaSessionStore', () => {
  const authSession = {
    findUnique: vi.fn(),
    create: vi.fn(),
    deleteMany: vi.fn(),
    updateMany: vi.fn(),
  };
  const transaction = vi.fn();
  const registerSource = vi.fn();
  const session = {
    id: 'token-hash',
    userId: 'user-1',
    createdAt: new Date('2026-11-27T00:00:00Z'),
    lastActiveAt: new Date('2026-11-27T00:00:00Z'),
    expiresAt: new Date('2026-12-11T00:00:00Z'),
  };
  let store: PrismaSessionStore;

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        PrismaSessionStore,
        {
          provide: DatabaseService,
          useValue: { authSession, $transaction: transaction },
        },
        { provide: AuthenticationStorage, useValue: { registerSource } },
      ],
    }).compile();
    store = module.get(PrismaSessionStore);
  });

  it('registers the persistent store and reads absent optional fields correctly', async () => {
    authSession.findUnique.mockResolvedValue({
      ...session,
      mfa: null,
      metadata: null,
    });
    expect(registerSource).toHaveBeenCalledWith({ sessions: store });
    await expect(store.getSession(session.id)).resolves.toStrictEqual(session);
    expect(authSession.findUnique).toHaveBeenCalledWith({
      where: { id: session.id },
    });
  });

  it('prunes expired sessions and inserts a new session in one transaction', async () => {
    const cleanup = Symbol('cleanup');
    const insert = Symbol('insert');
    authSession.deleteMany.mockReturnValue(cleanup);
    authSession.create.mockReturnValue(insert);

    await store.createSession(session);

    expect(authSession.deleteMany).toHaveBeenCalledWith({
      where: { expiresAt: { lte: session.lastActiveAt } },
    });
    expect(authSession.create).toHaveBeenCalledWith({
      data: { ...session, mfa: undefined, metadata: undefined },
    });
    expect(transaction).toHaveBeenCalledWith([cleanup, insert]);
  });

  it('only touches a row with an older timestamp and reports whether deletion won', async () => {
    const lastActiveAt = new Date('2026-11-27T00:02:00Z');
    await store.touchSession(session.id, lastActiveAt);
    expect(authSession.updateMany).toHaveBeenCalledWith({
      where: { id: session.id, lastActiveAt: { lt: lastActiveAt } },
      data: { lastActiveAt },
    });

    authSession.deleteMany
      .mockResolvedValueOnce({ count: 1 })
      .mockResolvedValueOnce({ count: 0 });
    await expect(store.deleteSession(session.id)).resolves.toBe(true);
    await expect(store.deleteSession(session.id)).resolves.toBe(false);
  });
});
