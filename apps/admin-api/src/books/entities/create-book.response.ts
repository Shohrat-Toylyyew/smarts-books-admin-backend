import { ApiProperty } from '@nestjs/swagger';
import { BookId } from './book.entity.js';

export class CreateBookResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created book' })
  message: string;

  @ApiProperty({ type: BookId })
  data: BookId;

  constructor(partial: Partial<CreateBookResponse>) {
    Object.assign(this, partial);
  }
}
