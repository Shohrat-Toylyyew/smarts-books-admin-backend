import { ApiProperty } from '@nestjs/swagger';
import { BookFile } from './book-file.entity.js';

export class GetBookFileByIdResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched book file' })
  message: string;

  @ApiProperty({ type: BookFile })
  data: BookFile;

  constructor(partial: Partial<GetBookFileByIdResponse>) {
    Object.assign(this, partial);
  }
}
