import { ApiProperty } from '@nestjs/swagger';
import { Book } from './book.entity.js';

export class CreateBookResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created book' })
  message: string;

  @ApiProperty({ type: Book })
  data: Book;

  constructor(partial: Partial<CreateBookResponse>) {
    Object.assign(this, partial);
  }
}
