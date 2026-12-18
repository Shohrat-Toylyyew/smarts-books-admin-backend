import { ApiProperty } from '@nestjs/swagger';
import { BookId } from './book.entity.js';

export class DeleteBookResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted book' })
  message: string;

  @ApiProperty({ type: BookId })
  data: BookId;

  constructor(partial: Partial<DeleteBookResponse>) {
    Object.assign(this, partial);
  }
}
