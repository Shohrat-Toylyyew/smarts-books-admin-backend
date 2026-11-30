import { ApiProperty } from '@nestjs/swagger';
import { BookFileId } from './book-file.entity.js';

export class DeleteBookFileResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted book' })
  message: string;

  @ApiProperty({ type: BookFileId })
  data: BookFileId;

  constructor(partial: Partial<DeleteBookFileResponse>) {
    Object.assign(this, partial);
  }
}
