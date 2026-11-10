import { ApiProperty } from '@nestjs/swagger';
import { Book } from './book.entity.js';

export class MultipleBooksData {
  @ApiProperty({ type: [Book] })
  books: Book[];

  @ApiProperty({ example: 3, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<MultipleBooksData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleBooksResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple books' })
  message: string;

  @ApiProperty({ type: MultipleBooksData })
  data: MultipleBooksData;

  constructor(partial: Partial<CreateMultipleBooksResponse>) {
    Object.assign(this, partial);
  }
}
