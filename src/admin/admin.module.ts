import { Module } from '@nestjs/common';
import { AuthorsModule } from './authors/authors.module.js';
import { BooksModule } from './books/books.module.js';
import { UsersModule } from './users/users.module.js';
import { GenresModule } from './genres/genres.module.js';
import { SeriesModule } from './series/series.module.js';
import { AuthModule } from './auth/auth.module.js';
import { RouterModule } from '@nestjs/core';
import { AdminsModule } from './admins/admins.module.js';
import { BookFilesModule } from './book-files/book-files.module.js';

@Module({
  imports: [
    AuthModule,
    AuthorsModule,
    BooksModule,
    GenresModule,
    SeriesModule,
    UsersModule,
    AdminsModule,
    BookFilesModule,

    RouterModule.register([
      {
        path: 'admin',
        module: AdminModule,
        children: [
          AuthModule,
          AuthorsModule,
          BooksModule,
          GenresModule,
          SeriesModule,
          UsersModule,
          AdminsModule,
          BookFilesModule
        ]
      }
    ])
  ]
})
export class AdminModule {}
