import { ApiProperty } from '@nestjs/swagger';
import { BookFileId } from './book-file.entity.js';

export class UpdateBookFileResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated book file' })
  message: string;

  @ApiProperty({ type: BookFileId })
  data: BookFileId;

  constructor(partial: Partial<UpdateBookFileResponse>) {
    Object.assign(this, partial);
  }
}
