-- CreateEnum
CREATE TYPE "BookFormat" AS ENUM ('EPUB', 'PDF', 'MOBI', 'AZW3', 'FB2', 'DJVU');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('MODERATOR', 'ADMIN', 'SUPERADMIN');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "username" VARCHAR(150) NOT NULL,
    "fullName" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password" TEXT NOT NULL,
    "avatar" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin-users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "username" VARCHAR(100) NOT NULL,
    "fullName" VARCHAR(255) NOT NULL,
    "password" TEXT NOT NULL,
    "avatar" TEXT,
    "role" "Role" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "admin-users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "authors" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nameEn" VARCHAR(255) NOT NULL,
    "nameRu" VARCHAR(255) NOT NULL,
    "nameTr" VARCHAR(255) NOT NULL,
    "nameTk" VARCHAR(255) NOT NULL,
    "authorImage" TEXT,
    "aboutAuthorEn" TEXT,
    "aboutAuthorRu" TEXT,
    "aboutAuthorTr" TEXT,
    "aboutAuthorTk" TEXT,
    "birthYear" INTEGER NOT NULL,
    "deathYear" INTEGER,

    CONSTRAINT "authors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "series" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nameEn" VARCHAR(255) NOT NULL,
    "nameRu" VARCHAR(255) NOT NULL,
    "nameTr" VARCHAR(255) NOT NULL,
    "nameTk" VARCHAR(255) NOT NULL,
    "aboutSerieEn" TEXT,
    "aboutSerieRu" TEXT,
    "aboutSerieTr" TEXT,
    "aboutSerieTk" TEXT,
    "startYear" INTEGER,
    "endYear" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "authorId" UUID,

    CONSTRAINT "series_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "genres" (
    "id" SERIAL NOT NULL,
    "nameEn" VARCHAR(150) NOT NULL,
    "nameRu" VARCHAR(150) NOT NULL,
    "nameTr" VARCHAR(150) NOT NULL,
    "nameTk" VARCHAR(150) NOT NULL,

    CONSTRAINT "genres_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "books" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nameEn" VARCHAR(255) NOT NULL,
    "nameRu" VARCHAR(255) NOT NULL,
    "nameTr" VARCHAR(255) NOT NULL,
    "nameTk" VARCHAR(255) NOT NULL,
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

    CONSTRAINT "books_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "favorite-books" (
    "userId" UUID NOT NULL,
    "bookId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "favorite-books_pkey" PRIMARY KEY ("userId","bookId")
);

-- CreateTable
CREATE TABLE "book-files" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "fileUrl" TEXT NOT NULL,
    "fileSizeByte" BIGINT NOT NULL,
    "format" "BookFormat" NOT NULL,
    "language" TEXT NOT NULL DEFAULT 'en',
    "isApproved" BOOLEAN NOT NULL DEFAULT false,
    "downloadCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "bookId" UUID NOT NULL,
    "uploaderId" UUID NOT NULL,

    CONSTRAINT "book-files_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "download-histories" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "downloadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "bookFileId" UUID NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "download-histories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "admin-users_username_key" ON "admin-users"("username");

-- CreateIndex
CREATE INDEX "authors_nameEn_idx" ON "authors"("nameEn");

-- CreateIndex
CREATE INDEX "authors_nameRu_idx" ON "authors"("nameRu");

-- CreateIndex
CREATE INDEX "authors_nameTk_idx" ON "authors"("nameTk");

-- CreateIndex
CREATE INDEX "authors_nameTr_idx" ON "authors"("nameTr");

-- CreateIndex
CREATE INDEX "authors_birthYear_idx" ON "authors"("birthYear");

-- CreateIndex
CREATE INDEX "authors_deathYear_idx" ON "authors"("deathYear");

-- CreateIndex
CREATE INDEX "series_nameEn_idx" ON "series"("nameEn");

-- CreateIndex
CREATE INDEX "series_nameRu_idx" ON "series"("nameRu");

-- CreateIndex
CREATE INDEX "series_nameTk_idx" ON "series"("nameTk");

-- CreateIndex
CREATE INDEX "series_nameTr_idx" ON "series"("nameTr");

-- CreateIndex
CREATE INDEX "series_authorId_idx" ON "series"("authorId");

-- CreateIndex
CREATE INDEX "series_startYear_idx" ON "series"("startYear");

-- CreateIndex
CREATE INDEX "series_endYear_idx" ON "series"("endYear");

-- CreateIndex
CREATE INDEX "genres_nameEn_idx" ON "genres"("nameEn");

-- CreateIndex
CREATE INDEX "genres_nameRu_idx" ON "genres"("nameRu");

-- CreateIndex
CREATE INDEX "genres_nameTk_idx" ON "genres"("nameTk");

-- CreateIndex
CREATE INDEX "genres_nameTr_idx" ON "genres"("nameTr");

-- CreateIndex
CREATE INDEX "books_nameEn_idx" ON "books"("nameEn");

-- CreateIndex
CREATE INDEX "books_nameRu_idx" ON "books"("nameRu");

-- CreateIndex
CREATE INDEX "books_nameTk_idx" ON "books"("nameTk");

-- CreateIndex
CREATE INDEX "books_nameTr_idx" ON "books"("nameTr");

-- CreateIndex
CREATE INDEX "books_publishYear_idx" ON "books"("publishYear");

-- CreateIndex
CREATE INDEX "books_authorId_idx" ON "books"("authorId");

-- CreateIndex
CREATE INDEX "books_genreId_idx" ON "books"("genreId");

-- CreateIndex
CREATE INDEX "books_serieId_idx" ON "books"("serieId");

-- CreateIndex
CREATE INDEX "book-files_uploaderId_idx" ON "book-files"("uploaderId");

-- CreateIndex
CREATE INDEX "book-files_bookId_idx" ON "book-files"("bookId");

-- CreateIndex
CREATE INDEX "book-files_isApproved_idx" ON "book-files"("isApproved");

-- CreateIndex
CREATE INDEX "book-files_format_idx" ON "book-files"("format");

-- CreateIndex
CREATE INDEX "book-files_language_idx" ON "book-files"("language");

-- CreateIndex
CREATE INDEX "book-files_downloadCount_idx" ON "book-files"("downloadCount");

-- CreateIndex
CREATE INDEX "download-histories_userId_downloadedAt_idx" ON "download-histories"("userId", "downloadedAt");

-- CreateIndex
CREATE INDEX "download-histories_bookFileId_idx" ON "download-histories"("bookFileId");

-- AddForeignKey
ALTER TABLE "series" ADD CONSTRAINT "series_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "authors"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "books" ADD CONSTRAINT "books_serieId_fkey" FOREIGN KEY ("serieId") REFERENCES "series"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "books" ADD CONSTRAINT "books_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "authors"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "books" ADD CONSTRAINT "books_genreId_fkey" FOREIGN KEY ("genreId") REFERENCES "genres"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "favorite-books" ADD CONSTRAINT "favorite-books_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "favorite-books" ADD CONSTRAINT "favorite-books_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book-files" ADD CONSTRAINT "book-files_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book-files" ADD CONSTRAINT "book-files_uploaderId_fkey" FOREIGN KEY ("uploaderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "download-histories" ADD CONSTRAINT "download-histories_bookFileId_fkey" FOREIGN KEY ("bookFileId") REFERENCES "book-files"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "download-histories" ADD CONSTRAINT "download-histories_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
