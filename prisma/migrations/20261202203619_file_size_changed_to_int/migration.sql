/*
  Warnings:

  - You are about to alter the column `fileSizeByte` on the `book-files` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Integer`.

*/
-- AlterTable
ALTER TABLE "book-files" ALTER COLUMN "fileSizeByte" SET DATA TYPE INTEGER;
