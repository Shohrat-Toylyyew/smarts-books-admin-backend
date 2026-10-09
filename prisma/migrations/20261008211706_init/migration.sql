-- CreateEnum
CREATE TYPE "EbookFormat" AS ENUM ('EPUB', 'PDF', 'MOBI', 'AZW3', 'FB2', 'DJVU');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'MODERATOR', 'ADMIN');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "avatar" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Author" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nameEn" TEXT NOT NULL,
    "nameRu" TEXT NOT NULL,
    "nameTr" TEXT NOT NULL,
    "nameTk" TEXT NOT NULL,
    "authorImage" TEXT,
    "aboutAuthorEn" TEXT,
    "aboutAuthorRu" TEXT,
    "aboutAuthorTr" TEXT,
    "aboutAuthorTk" TEXT,
    "birthYear" INTEGER NOT NULL,
    "deathYear" INTEGER,

    CONSTRAINT "Author_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Serie" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nameEn" TEXT NOT NULL,
    "nameRu" TEXT NOT NULL,
    "nameTr" TEXT NOT NULL,
    "nameTk" TEXT NOT NULL,
    "aboutSerieEn" TEXT,
    "aboutSerieRu" TEXT,
    "aboutSerieTr" TEXT,
    "aboutSerieTk" TEXT,
    "startYear" INTEGER,
    "endYear" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "authorId" UUID,

    CONSTRAINT "Serie_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Genre" (
    "id" SERIAL NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameRu" TEXT NOT NULL,
    "nameTr" TEXT NOT NULL,
    "nameTk" TEXT NOT NULL,

    CONSTRAINT "Genre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Book" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nameEn" TEXT NOT NULL,
    "nameRu" TEXT NOT NULL,
    "nameTr" TEXT NOT NULL,
    "nameTk" TEXT NOT NULL,
    "coverImage" TEXT,
    "aboutBookEn" TEXT,
    "aboutBookRu" TEXT,
    "aboutBookTr" TEXT,
    "aboutBookTk" TEXT,
    "publishYear" INTEGER,
    "serieId" UUID,
    "authorId" UUID,
    "genreId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Book_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FavoriteBook" (
    "userId" UUID NOT NULL,
    "bookId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FavoriteBook_pkey" PRIMARY KEY ("userId","bookId")
);

-- CreateTable
CREATE TABLE "EbookFile" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "fileUrl" TEXT NOT NULL,
    "fileSizeByte" BIGINT NOT NULL,
    "format" "EbookFormat" NOT NULL,
    "language" TEXT NOT NULL DEFAULT 'en',
    "isApproved" BOOLEAN NOT NULL DEFAULT false,
    "downloadCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "bookId" UUID NOT NULL,
    "uploaderId" UUID NOT NULL,

    CONSTRAINT "EbookFile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DownloadHistory" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "downloadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ebookFileId" UUID NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "DownloadHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Author_nameEn_idx" ON "Author"("nameEn");

-- CreateIndex
CREATE INDEX "Author_nameRu_idx" ON "Author"("nameRu");

-- CreateIndex
CREATE INDEX "Author_nameTk_idx" ON "Author"("nameTk");

-- CreateIndex
CREATE INDEX "Author_nameTr_idx" ON "Author"("nameTr");

-- CreateIndex
CREATE INDEX "Author_birthYear_idx" ON "Author"("birthYear");

-- CreateIndex
CREATE INDEX "Author_deathYear_idx" ON "Author"("deathYear");

-- CreateIndex
CREATE INDEX "Serie_nameEn_idx" ON "Serie"("nameEn");

-- CreateIndex
CREATE INDEX "Serie_nameRu_idx" ON "Serie"("nameRu");

-- CreateIndex
CREATE INDEX "Serie_nameTk_idx" ON "Serie"("nameTk");

-- CreateIndex
CREATE INDEX "Serie_nameTr_idx" ON "Serie"("nameTr");

-- CreateIndex
CREATE INDEX "Serie_authorId_idx" ON "Serie"("authorId");

-- CreateIndex
CREATE INDEX "Serie_startYear_idx" ON "Serie"("startYear");

-- CreateIndex
CREATE INDEX "Serie_endYear_idx" ON "Serie"("endYear");

-- CreateIndex
CREATE INDEX "Genre_nameEn_idx" ON "Genre"("nameEn");

-- CreateIndex
CREATE INDEX "Genre_nameRu_idx" ON "Genre"("nameRu");

-- CreateIndex
CREATE INDEX "Genre_nameTk_idx" ON "Genre"("nameTk");

-- CreateIndex
CREATE INDEX "Genre_nameTr_idx" ON "Genre"("nameTr");

-- CreateIndex
CREATE INDEX "Book_nameEn_idx" ON "Book"("nameEn");

-- CreateIndex
CREATE INDEX "Book_nameRu_idx" ON "Book"("nameRu");

-- CreateIndex
CREATE INDEX "Book_nameTk_idx" ON "Book"("nameTk");

-- CreateIndex
CREATE INDEX "Book_nameTr_idx" ON "Book"("nameTr");

-- CreateIndex
CREATE INDEX "Book_publishYear_idx" ON "Book"("publishYear");

-- CreateIndex
CREATE INDEX "Book_authorId_idx" ON "Book"("authorId");

-- CreateIndex
CREATE INDEX "Book_genreId_idx" ON "Book"("genreId");

-- CreateIndex
CREATE INDEX "Book_serieId_idx" ON "Book"("serieId");

-- CreateIndex
CREATE INDEX "EbookFile_uploaderId_idx" ON "EbookFile"("uploaderId");

-- CreateIndex
CREATE INDEX "EbookFile_bookId_idx" ON "EbookFile"("bookId");

-- CreateIndex
CREATE INDEX "EbookFile_isApproved_idx" ON "EbookFile"("isApproved");

-- CreateIndex
CREATE INDEX "EbookFile_format_idx" ON "EbookFile"("format");

-- CreateIndex
CREATE INDEX "EbookFile_language_idx" ON "EbookFile"("language");

-- CreateIndex
CREATE INDEX "EbookFile_downloadCount_idx" ON "EbookFile"("downloadCount");

-- CreateIndex
CREATE INDEX "DownloadHistory_userId_downloadedAt_idx" ON "DownloadHistory"("userId", "downloadedAt");

-- CreateIndex
CREATE INDEX "DownloadHistory_ebookFileId_idx" ON "DownloadHistory"("ebookFileId");

-- AddForeignKey
ALTER TABLE "Serie" ADD CONSTRAINT "Serie_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Author"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Book" ADD CONSTRAINT "Book_serieId_fkey" FOREIGN KEY ("serieId") REFERENCES "Serie"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Book" ADD CONSTRAINT "Book_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Author"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Book" ADD CONSTRAINT "Book_genreId_fkey" FOREIGN KEY ("genreId") REFERENCES "Genre"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteBook" ADD CONSTRAINT "FavoriteBook_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteBook" ADD CONSTRAINT "FavoriteBook_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EbookFile" ADD CONSTRAINT "EbookFile_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EbookFile" ADD CONSTRAINT "EbookFile_uploaderId_fkey" FOREIGN KEY ("uploaderId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DownloadHistory" ADD CONSTRAINT "DownloadHistory_ebookFileId_fkey" FOREIGN KEY ("ebookFileId") REFERENCES "EbookFile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DownloadHistory" ADD CONSTRAINT "DownloadHistory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
