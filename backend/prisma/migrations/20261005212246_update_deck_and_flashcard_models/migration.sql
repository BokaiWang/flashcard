/*
  Warnings:

  - You are about to drop the column `level` on the `Deck` table. All the data in the column will be lost.
  - You are about to drop the column `meaningEn` on the `Flashcard` table. All the data in the column will be lost.
  - You are about to drop the column `meaningZh` on the `Flashcard` table. All the data in the column will be lost.
  - Added the required column `cloze` to the `Flashcard` table without a default value. This is not possible if the table is not empty.
  - Added the required column `learningState` to the `Flashcard` table without a default value. This is not possible if the table is not empty.
  - Added the required column `meaning` to the `Flashcard` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "LearningState" AS ENUM ('NEW', 'NOT_FAMILIAR', 'MASTERED');

-- AlterTable
ALTER TABLE "Deck" DROP COLUMN "level";

-- AlterTable
ALTER TABLE "Flashcard" DROP COLUMN "meaningEn",
DROP COLUMN "meaningZh",
ADD COLUMN     "cloze" TEXT NOT NULL,
ADD COLUMN     "learningState" "LearningState" NOT NULL,
ADD COLUMN     "meaning" TEXT NOT NULL;
