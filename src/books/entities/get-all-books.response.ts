import { ApiProperty } from '@nestjs/swagger';
import { Book } from './book.entity.js';

export class BooksListData {
  @ApiProperty({ type: [Book] })
  books: Book[];

  @ApiProperty({ example: 42, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<BooksListData>) {
    Object.assign(this, partial);
  }
}

export class GetAllBooksResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched all books' })
  message: string;

  @ApiProperty({ type: BooksListData })
  data: BooksListData;

  constructor(partial: Partial<GetAllBooksResponse>) {
    Object.assign(this, partial);
  }
}
