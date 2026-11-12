/*
  Warnings:

  - Added the required column `deckId` to the `StudyActivity` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "StudyActivity" ADD COLUMN     "deckId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "StudyActivity" ADD CONSTRAINT "StudyActivity_deckId_fkey" FOREIGN KEY ("deckId") REFERENCES "Deck"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
