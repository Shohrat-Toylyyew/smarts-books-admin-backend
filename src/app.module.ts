import { Module } from '@nestjs/common';
import { AuthorsModule } from './authors/authors.module.js';
import { UsersModule } from './users/users.module.js';
import { BooksModule } from './books/books.module.js';

@Module({
  imports: [AuthorsModule, UsersModule, BooksModule],
})
export class AppModule {}
