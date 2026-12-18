import { Module } from '@nestjs/common';
import { PrismaModule } from '@app/database';
import { BooksController } from './books.controller.js';
import { BooksService } from './books.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [BooksController],
  providers: [BooksService]
})
export class BooksModule {}
