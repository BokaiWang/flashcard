/*
  Warnings:

  - You are about to drop the column `correct` on the `FlashcardProgress` table. All the data in the column will be lost.
  - You are about to drop the column `incorrect` on the `FlashcardProgress` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "FlashcardProgress" DROP COLUMN "correct",
DROP COLUMN "incorrect",
ADD COLUMN     "correctCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "incorrectCount" INTEGER NOT NULL DEFAULT 0;
