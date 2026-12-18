import { ApiProperty } from '@nestjs/swagger';
import { BookId } from './book.entity.js';

export class UpdateBookResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated book' })
  message: string;

  @ApiProperty({ type: BookId })
  data: BookId;

  constructor(partial: Partial<UpdateBookResponse>) {
    Object.assign(this, partial);
  }
}
