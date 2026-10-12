import { Module } from '@nestjs/common';
import { AuthorsModule } from './authors/authors.module.js';
import { BooksModule } from './books/books.module.js';
import { UsersModule } from './users/users.module.js';
import { GenresModule } from './genres/genres.module.js';
import { SeriesModule } from './series/series.module.js';
import { AuthModule } from './auth/auth.module.js';
import { BookFilesModule } from './book-files/book-files.module.js';

@Module({
  imports: [
    AuthorsModule,
    UsersModule,
    BooksModule,
    GenresModule,
    SeriesModule,
    AuthModule,
    BookFilesModule
  ]
})
export class ClientModule {}
