import { ApiProperty } from '@nestjs/swagger';
import { BookId } from './book.entity.js';

export class CreatedBooksIdsData {
  @ApiProperty({ type: [BookId] })
  books: BookId[];

  @ApiProperty({ type: Number })
  totalCount: number;

  constructor(partial: Partial<CreatedBooksIdsData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleBooksResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple books' })
  message: string;

  @ApiProperty({ type: CreatedBooksIdsData })
  data: CreatedBooksIdsData;

  constructor(partial: Partial<CreateMultipleBooksResponse>) {
    Object.assign(this, partial);
  }
}
