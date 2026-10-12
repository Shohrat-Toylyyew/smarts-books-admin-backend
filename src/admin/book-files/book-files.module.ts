import { Module } from '@nestjs/common';
import { BookFilesService } from './book-files.service.js';
import { BookFilesController } from './book-files.controller.js';

@Module({
  controllers: [BookFilesController],
  providers: [BookFilesService],
})
export class BookFilesModule {}
