import { PartialType } from '@nestjs/swagger';
import { CreateBookFileDto } from './create-book-file.dto.js';

export class UpdateBookFileDto extends PartialType(CreateBookFileDto) {}
