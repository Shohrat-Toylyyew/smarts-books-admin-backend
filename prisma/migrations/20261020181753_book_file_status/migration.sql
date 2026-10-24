/*
  Warnings:

  - You are about to drop the column `isApproved` on the `book-files` table. All the data in the column will be lost.
  - Added the required column `status` to the `book-files` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Status" AS ENUM ('ACCEPTED', 'BLOCKED', 'PENDING');

-- DropIndex
DROP INDEX "book-files_isApproved_idx";

-- AlterTable
ALTER TABLE "book-files" DROP COLUMN "isApproved",
ADD COLUMN     "status" "Status" NOT NULL;

-- CreateIndex
CREATE INDEX "admin-users_fullName_idx" ON "admin-users"("fullName");

-- CreateIndex
CREATE INDEX "admin-users_role_idx" ON "admin-users"("role");

-- CreateIndex
CREATE INDEX "book-files_status_idx" ON "book-files"("status");

-- CreateIndex
CREATE INDEX "users_fullName_idx" ON "users"("fullName");
