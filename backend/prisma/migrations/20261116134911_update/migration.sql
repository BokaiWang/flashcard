/*
  Warnings:

  - Added the required column `flashcardsCount` to the `StudyActivity` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "StudyActivity" ADD COLUMN     "flashcardsCount" INTEGER NOT NULL;
