import { ApiProperty } from '@nestjs/swagger';
import { Book } from './book.entity.js';

export class UpdatedBookId {
  @ApiProperty({
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<UpdatedBookId>) {
    Object.assign(this, partial);
  }
}
export class UpdateBookResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated book' })
  message: string;

  @ApiProperty({ type: UpdatedBookId })
  data: UpdatedBookId;

  constructor(partial: Partial<UpdateBookResponse>) {
    Object.assign(this, partial);
  }
}
