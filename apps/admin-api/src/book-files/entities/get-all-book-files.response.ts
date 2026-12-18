import { ApiProperty } from '@nestjs/swagger';
import { BookFile } from './book-file.entity.js';

export class BookFilesListData {
  @ApiProperty({ type: [BookFile] })
  bookFiles: BookFile[];

  @ApiProperty({ type: Number })
  totalCount: number;

  constructor(partial: Partial<BookFilesListData>) {
    Object.assign(this, partial);
  }
}

export class GetAllBookFilesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched all book files' })
  message: string;

  @ApiProperty({ type: BookFilesListData })
  data: BookFilesListData;

  constructor(partial: Partial<GetAllBookFilesResponse>) {
    Object.assign(this, partial);
  }
}
