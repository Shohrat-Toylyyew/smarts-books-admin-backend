/*
  Warnings:

  - Changed the type of `language` on the `book-files` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "Language" AS ENUM ('EN', 'RU', 'TK', 'TR');

-- AlterTable
ALTER TABLE "book-files" DROP COLUMN "language",
ADD COLUMN     "language" "Language" NOT NULL;

-- CreateIndex
CREATE INDEX "book-files_language_idx" ON "book-files"("language");
