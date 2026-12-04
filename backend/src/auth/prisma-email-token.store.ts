import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type EmailTokenPurpose,
  type EmailTokenRecord,
  type EmailTokenStore,
} from '@nestjs/authentication';
import { DatabaseService } from '../database/database.service.js';
import type { EmailVerification } from '../generated/prisma/client.js';

const MAX_PENDING_TOKENS = 100_000;

@Injectable()
export class PrismaEmailTokenStore implements EmailTokenStore {
  constructor(
    private readonly database: DatabaseService,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({ emailTokens: this });
  }

  async saveEmailToken(record: EmailTokenRecord): Promise<void> {
    const { id, createdAt, ...data } = record;
    await this.database.$transaction([
      this.database.emailVerification.create({
        data: { ...data, tokenHash: id, sentAt: createdAt },
      }),
      this.database.emailVerification.deleteMany({
        where: { expiresAt: { lte: createdAt } },
      }),
      this.database.$executeRaw`
        DELETE FROM "EmailVerification"
        WHERE "tokenHash" IN (
          SELECT "tokenHash"
          FROM "EmailVerification"
          ORDER BY "expiresAt" DESC, "tokenHash" DESC
          OFFSET ${MAX_PENDING_TOKENS}
        )
      `,
    ]);
  }

  async consumeEmailToken(
    id: string,
    purpose: EmailTokenPurpose,
  ): Promise<EmailTokenRecord | undefined> {
    const [record] = await this.database.$queryRaw<EmailVerification[]>`
      DELETE FROM "EmailVerification"
      WHERE "tokenHash" = ${id} AND "purpose" = ${purpose}
      RETURNING *
    `;
    if (!record) return undefined;

    const { userId, email, sentAt, expiresAt, fingerprint } = record;
    return {
      id,
      purpose,
      userId,
      email,
      createdAt: sentAt,
      expiresAt,
      ...(fingerprint !== null && { fingerprint }),
    };
  }

  async deleteUserEmailTokens(
    userId: string,
    purpose: EmailTokenPurpose,
  ): Promise<void> {
    await this.database.emailVerification.deleteMany({
      where: { userId, purpose },
    });
  }
}
