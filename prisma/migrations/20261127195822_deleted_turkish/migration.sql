/*
  Warnings:

  - The values [TR] on the enum `Language` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `aboutAuthorTr` on the `authors` table. All the data in the column will be lost.
  - You are about to drop the column `nameTr` on the `authors` table. All the data in the column will be lost.
  - You are about to drop the column `nameTr` on the `books` table. All the data in the column will be lost.
  - You are about to drop the column `nameTr` on the `genres` table. All the data in the column will be lost.
  - You are about to drop the column `aboutSerieTr` on the `series` table. All the data in the column will be lost.
  - You are about to drop the column `nameTr` on the `series` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Language_new" AS ENUM ('EN', 'RU', 'TK');
ALTER TABLE "book-files" ALTER COLUMN "language" TYPE "Language_new" USING ("language"::text::"Language_new");
ALTER TYPE "Language" RENAME TO "Language_old";
ALTER TYPE "Language_new" RENAME TO "Language";
DROP TYPE "public"."Language_old";
COMMIT;

-- DropIndex
DROP INDEX "authors_nameTr_idx";

-- DropIndex
DROP INDEX "books_nameTr_key";

-- DropIndex
DROP INDEX "genres_nameTr_key";

-- DropIndex
DROP INDEX "series_nameTr_key";

-- AlterTable
ALTER TABLE "authors" DROP COLUMN "aboutAuthorTr",
DROP COLUMN "nameTr";

-- AlterTable
ALTER TABLE "books" DROP COLUMN "nameTr";

-- AlterTable
ALTER TABLE "genres" DROP COLUMN "nameTr";

-- AlterTable
ALTER TABLE "series" DROP COLUMN "aboutSerieTr",
DROP COLUMN "nameTr";
