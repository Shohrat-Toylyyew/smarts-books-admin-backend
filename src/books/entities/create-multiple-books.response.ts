import { ApiProperty } from '@nestjs/swagger';
import { CreatedBookId } from './create-book.response.js';

export class CreatedBooksIdsData {
  @ApiProperty({ type: [CreatedBookId] })
  books: CreatedBookId[];

  @ApiProperty({ type: 'integer' })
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
