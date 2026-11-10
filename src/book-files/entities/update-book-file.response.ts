import { ApiProperty } from '@nestjs/swagger';
import { BookFile } from './book-file.entity.js';

export class UpdateBookFileResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated book file' })
  message: string;

  @ApiProperty({ type: BookFile })
  data: BookFile;

  constructor(partial: Partial<UpdateBookFileResponse>) {
    Object.assign(this, partial);
  }
}
