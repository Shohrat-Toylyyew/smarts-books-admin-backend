/*
  Warnings:

  - You are about to alter the column `username` on the `admin-users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `fullName` on the `admin-users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameEn` on the `authors` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameRu` on the `authors` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameTr` on the `authors` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameTk` on the `authors` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameEn` on the `books` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameRu` on the `books` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameTr` on the `books` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameTk` on the `books` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameEn` on the `genres` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - You are about to alter the column `nameRu` on the `genres` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - You are about to alter the column `nameTr` on the `genres` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - You are about to alter the column `nameTk` on the `genres` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - You are about to alter the column `nameEn` on the `series` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameRu` on the `series` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameTr` on the `series` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `nameTk` on the `series` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `username` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - You are about to alter the column `fullName` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `email` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.

*/
-- AlterTable
ALTER TABLE "admin-users" ALTER COLUMN "username" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "fullName" SET DATA TYPE VARCHAR(255);

-- AlterTable
ALTER TABLE "authors" ALTER COLUMN "nameEn" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameRu" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameTr" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameTk" SET DATA TYPE VARCHAR(255);

-- AlterTable
ALTER TABLE "books" ALTER COLUMN "nameEn" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameRu" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameTr" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameTk" SET DATA TYPE VARCHAR(255);

-- AlterTable
ALTER TABLE "genres" ALTER COLUMN "nameEn" SET DATA TYPE VARCHAR(150),
ALTER COLUMN "nameRu" SET DATA TYPE VARCHAR(150),
ALTER COLUMN "nameTr" SET DATA TYPE VARCHAR(150),
ALTER COLUMN "nameTk" SET DATA TYPE VARCHAR(150);

-- AlterTable
ALTER TABLE "series" ALTER COLUMN "nameEn" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameRu" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameTr" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "nameTk" SET DATA TYPE VARCHAR(255);

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "username" SET DATA TYPE VARCHAR(150),
ALTER COLUMN "fullName" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "email" SET DATA TYPE VARCHAR(255);
