import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '@app/database';
import { AuthModule } from './auth/auth.module.js';
import { BooksModule } from './books/books.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    PrismaModule,
    AuthModule,
    BooksModule
  ]
})
export class AppModule {}