import { ApiProperty } from '@nestjs/swagger';
import { Book } from './book.entity.js';

export class CreatedBookId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<CreatedBookId>) {
    Object.assign(this, partial);
  }
}

export class CreateBookResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created book' })
  message: string;

  @ApiProperty({ type: CreatedBookId })
  data: CreatedBookId;

  constructor(partial: Partial<CreateBookResponse>) {
    Object.assign(this, partial);
  }
}
