import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AuthorsModule } from './authors/authors.module.js';
import { BooksModule } from './books/books.module.js';
import { GenresModule } from './genres/genres.module.js';
import { SeriesModule } from './series/series.module.js';
import { UsersModule } from './users/users.module.js';
import { AdminsModule } from './admins/admins.module.js';
import { BookFilesModule } from './book-files/book-files.module.js';
import { FilesModule } from './files/files.module.js';
import { ProfileModule } from './profile/profile.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    PrismaModule,
    AuthModule,
    AuthorsModule,
    BooksModule,
    GenresModule,
    SeriesModule,
    UsersModule,
    AdminsModule,
    BookFilesModule,
    FilesModule,
    ProfileModule
  ]
})
export class AppModule {}
