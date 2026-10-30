import { ApiProperty } from '@nestjs/swagger';
import { Book } from './book.entity.js';

export class GetBookByIdResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched book' })
  message: string;

  @ApiProperty({ type: Book })
  data: Book;

  constructor(partial: Partial<GetBookByIdResponse>) {
    Object.assign(this, partial);
  }
}
