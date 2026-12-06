ALTER TABLE "User" ADD COLUMN "passwordResetSentAt" TIMESTAMP(3);
CREATE INDEX "User_password_reset_email_idx" ON "User" (lower("email"));
