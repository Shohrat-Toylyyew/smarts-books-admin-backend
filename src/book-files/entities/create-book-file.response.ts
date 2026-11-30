import { ApiProperty } from '@nestjs/swagger';
import { BookFileId } from './book-file.entity.js';

export class CreateBookFileResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created book file' })
  message: string;

  @ApiProperty({ type: BookFileId })
  data: BookFileId;

  constructor(partial: Partial<CreateBookFileResponse>) {
    Object.assign(this, partial);
  }
}
