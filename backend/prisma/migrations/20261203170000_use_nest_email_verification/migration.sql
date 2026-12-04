BEGIN;

ALTER TABLE "User" ADD COLUMN "emailVerificationSentAt" TIMESTAMP(3);

UPDATE "User"
SET "emailVerificationSentAt" = verification."sentAt"
FROM "EmailVerification" verification
WHERE "User"."id" = verification."userId";

UPDATE "EmailVerification"
SET "tokenHash" = rtrim(translate(encode(decode("tokenHash", 'hex'), 'base64'), '+/', '-_'), '=')
WHERE "tokenHash" ~ '^[0-9a-f]{64}$';

ALTER TABLE "EmailVerification"
  ADD COLUMN "purpose" TEXT NOT NULL DEFAULT 'email-verification',
  ADD COLUMN "fingerprint" TEXT,
  DROP CONSTRAINT "EmailVerification_pkey";

ALTER TABLE "EmailVerification"
  ADD CONSTRAINT "EmailVerification_pkey" PRIMARY KEY USING INDEX "EmailVerification_tokenHash_key",
  ALTER COLUMN "purpose" DROP DEFAULT;

CREATE INDEX "EmailVerification_userId_purpose_idx" ON "EmailVerification"("userId", "purpose");
CREATE INDEX "EmailVerification_expiresAt_idx" ON "EmailVerification"("expiresAt");

COMMIT;
