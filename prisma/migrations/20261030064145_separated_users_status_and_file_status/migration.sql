/*
  Warnings:

  - Changed the type of `status` on the `book-files` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "FileStatus" AS ENUM ('ACCEPTED', 'BLOCKED', 'PENDING');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('ACCEPTED', 'BLOCKED');

-- AlterTable
ALTER TABLE "book-files" DROP COLUMN "status",
ADD COLUMN     "status" "FileStatus" NOT NULL;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "status" "UserStatus" NOT NULL DEFAULT 'ACCEPTED';

-- DropEnum
DROP TYPE "Status";

-- CreateIndex
CREATE INDEX "book-files_status_idx" ON "book-files"("status");
