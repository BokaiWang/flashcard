/*
  Warnings:

  - Made the column `example` on table `Flashcard` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Flashcard" ALTER COLUMN "example" SET NOT NULL,
ALTER COLUMN "cloze" DROP NOT NULL;
