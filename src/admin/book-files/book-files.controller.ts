import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete
} from '@nestjs/common';
import { BookFilesService } from './book-files.service.js';
import { CreateBookFileDto } from './dto/create-book-file.dto.js';
import { UpdateBookFileDto } from './dto/update-book-file.dto.js';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Admin - Book Files')
@Controller('book-files')
export class BookFilesController {
  constructor(private readonly bookFilesService: BookFilesService) {}

  @Post()
  create(@Body() createBookFileDto: CreateBookFileDto) {
    return this.bookFilesService.create(createBookFileDto);
  }

  @Get()
  findAll() {
    return this.bookFilesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookFilesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateBookFileDto: UpdateBookFileDto
  ) {
    return this.bookFilesService.update(+id, updateBookFileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bookFilesService.remove(+id);
  }
}
