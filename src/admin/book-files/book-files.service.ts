import { Injectable } from '@nestjs/common';
import { CreateBookFileDto } from './dto/create-book-file.dto.js';
import { UpdateBookFileDto } from './dto/update-book-file.dto.js';

@Injectable()
export class BookFilesService {
  create(createBookFileDto: CreateBookFileDto) {
    return 'This action adds a new bookFile';
  }

  findAll() {
    return `This action returns all bookFiles`;
  }

  findOne(id: number) {
    return `This action returns a #${id} bookFile`;
  }

  update(id: number, updateBookFileDto: UpdateBookFileDto) {
    return `This action updates a #${id} bookFile`;
  }

  remove(id: number) {
    return `This action removes a #${id} bookFile`;
  }
}
