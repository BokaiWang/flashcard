/*
  Warnings:

  - The values [NOT_FAMILIAR] on the enum `LearningState` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "LearningState_new" AS ENUM ('NEW', 'UNKNOWN', 'FAMILIAR', 'MASTERED');
ALTER TABLE "public"."FlashcardProgress" ALTER COLUMN "learningState" DROP DEFAULT;
ALTER TABLE "FlashcardProgress" ALTER COLUMN "learningState" TYPE "LearningState_new" USING ("learningState"::text::"LearningState_new");
ALTER TYPE "LearningState" RENAME TO "LearningState_old";
ALTER TYPE "LearningState_new" RENAME TO "LearningState";
DROP TYPE "public"."LearningState_old";
ALTER TABLE "FlashcardProgress" ALTER COLUMN "learningState" SET DEFAULT 'NEW';
COMMIT;
