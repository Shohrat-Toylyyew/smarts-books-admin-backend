-- DropForeignKey
ALTER TABLE "book-files" DROP CONSTRAINT "book-files_bookId_fkey";

-- DropForeignKey
ALTER TABLE "book-files" DROP CONSTRAINT "book-files_uploaderId_fkey";

-- AlterTable
ALTER TABLE "book-files" ALTER COLUMN "bookId" DROP NOT NULL,
ALTER COLUMN "uploaderId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "book-files" ADD CONSTRAINT "book-files_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "books"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book-files" ADD CONSTRAINT "book-files_uploaderId_fkey" FOREIGN KEY ("uploaderId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
