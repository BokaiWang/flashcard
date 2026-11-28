import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type SessionRecord,
  type SessionStore,
} from '@nestjs/authentication';
import { DatabaseService } from '../database/database.service.js';
import type { AuthSession, Prisma } from '../generated/prisma/client.js';

function toSessionRecord({
  mfa,
  metadata,
  ...session
}: AuthSession): SessionRecord {
  return {
    ...session,
    ...(mfa !== null && { mfa }),
    ...(metadata !== null &&
      typeof metadata === 'object' &&
      !Array.isArray(metadata) && { metadata }),
  };
}

@Injectable()
export class PrismaSessionStore implements SessionStore {
  constructor(
    private readonly database: DatabaseService,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({ sessions: this });
  }

  async getSession(id: string): Promise<SessionRecord | undefined> {
    const session = await this.database.authSession.findUnique({
      where: { id },
    });
    return session ? toSessionRecord(session) : undefined;
  }

  async createSession(record: SessionRecord): Promise<void> {
    const { id, userId, createdAt, expiresAt, lastActiveAt, mfa, metadata } =
      record;
    await this.database.$transaction([
      this.database.authSession.deleteMany({
        where: { expiresAt: { lte: lastActiveAt } },
      }),
      this.database.authSession.create({
        data: {
          id,
          userId,
          createdAt,
          expiresAt,
          lastActiveAt,
          mfa,
          metadata: metadata as Prisma.InputJsonObject | undefined,
        },
      }),
    ]);
  }

  async touchSession(id: string, lastActiveAt: Date): Promise<void> {
    await this.database.authSession.updateMany({
      where: { id, lastActiveAt: { lt: lastActiveAt } },
      data: { lastActiveAt },
    });
  }

  async deleteSession(id: string): Promise<boolean> {
    const { count } = await this.database.authSession.deleteMany({
      where: { id },
    });
    return count > 0;
  }

  async listUserSessions(userId: string): Promise<SessionRecord[]> {
    const sessions = await this.database.authSession.findMany({
      where: { userId },
    });
    return sessions.map(toSessionRecord);
  }

  async deleteUserSessions(userId: string): Promise<void> {
    await this.database.authSession.deleteMany({ where: { userId } });
  }
}
