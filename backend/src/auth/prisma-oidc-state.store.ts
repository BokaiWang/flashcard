import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type OidcStateStore,
  type OidcTransaction,
} from '@nestjs/authentication';
import { DatabaseService } from '../database/database.service.js';
import type { OidcState } from '../generated/prisma/client.js';

const maxPendingLogins = 10_000;

@Injectable()
export class PrismaOidcStateStore implements OidcStateStore {
  constructor(
    private readonly database: DatabaseService,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({ oidcStates: this });
  }

  async saveOidcState(transaction: OidcTransaction): Promise<void> {
    const {
      state,
      provider,
      nonce,
      codeVerifier,
      redirectTo,
      createdAt,
      expiresAt,
    } = transaction;
    // Serialize the bounded cleanup across Vercel instances.
    await this.database.$transaction(async (database) => {
      await database.$executeRaw`SELECT pg_advisory_xact_lock(hashtext('kotoba_oidc_states'))`;
      await database.oidcState.create({
        data: {
          state,
          provider,
          nonce,
          codeVerifier,
          redirectTo,
          createdAt,
          expiresAt,
        },
      });
      await database.$executeRaw`
        DELETE FROM "OidcState"
        WHERE "expiresAt" <= ${createdAt}
          OR "state" IN (
            SELECT "state" FROM "OidcState" WHERE "expiresAt" > ${createdAt}
            ORDER BY "expiresAt" DESC, "state" OFFSET ${maxPendingLogins}
          )
      `;
    });
  }

  async consumeOidcState(state: string): Promise<OidcTransaction | undefined> {
    const [record] = await this.database.$queryRaw<OidcState[]>`
      DELETE FROM "OidcState" WHERE "state" = ${state} RETURNING *
    `;
    if (!record) return undefined;

    const { nonce, redirectTo, ...transaction } = record;
    return {
      ...transaction,
      nonce: nonce ?? undefined,
      redirectTo: redirectTo ?? undefined,
    };
  }
}
