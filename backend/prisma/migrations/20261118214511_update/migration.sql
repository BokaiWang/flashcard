/*
  Warnings:

  - Made the column `pitchAccent` on table `Flashcard` required. This step will fail if there are existing NULL values in that column.
  - Made the column `cloze` on table `Flashcard` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Flashcard" ALTER COLUMN "pitchAccent" SET NOT NULL,
ALTER COLUMN "cloze" SET NOT NULL,
ALTER COLUMN "updatedAt" SET DEFAULT CURRENT_TIMESTAMP;
