import { ApiProperty } from '@nestjs/swagger';
import { BookFile } from './book-file.entity.js';

export class MultipleBookFilesData {
  @ApiProperty({ type: [BookFile] })
  bookFiles: BookFile[];

  @ApiProperty({ example: 3, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<MultipleBookFilesData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleBookFilesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple book files' })
  message: string;

  @ApiProperty({ type: MultipleBookFilesData })
  data: MultipleBookFilesData;

  constructor(partial: Partial<CreateMultipleBookFilesResponse>) {
    Object.assign(this, partial);
  }
}
