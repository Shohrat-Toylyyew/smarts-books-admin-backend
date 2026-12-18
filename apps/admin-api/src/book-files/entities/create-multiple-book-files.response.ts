import { ApiProperty } from '@nestjs/swagger';
import { BookFileId } from './book-file.entity.js';

export class CreatedBookFileIdsData {
  @ApiProperty({ type: [BookFileId] })
  bookFiles: BookFileId[];

  @ApiProperty({ type: Number })
  totalCount: number;

  constructor(partial: Partial<CreatedBookFileIdsData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleBookFilesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple book files' })
  message: string;

  @ApiProperty({ type: CreatedBookFileIdsData })
  data: CreatedBookFileIdsData;

  constructor(partial: Partial<CreateMultipleBookFilesResponse>) {
    Object.assign(this, partial);
  }
}
