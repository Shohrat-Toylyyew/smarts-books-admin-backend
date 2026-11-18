import { ApiProperty } from '@nestjs/swagger';
import { BookListItem } from './book-list-item.entity.js';

export class BooksListData {
  @ApiProperty({ type: [BookListItem] })
  books: BookListItem[];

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
