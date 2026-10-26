import { Module } from '@nestjs/common';
import { BookFilesController } from './book-files.controller.js';
import { BookFilesService } from './book-files.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [BookFilesController],
  providers: [BookFilesService]
})
export class BookFilesModule {}
