import { ApiProperty } from '@nestjs/swagger';
import { BookFileEntity } from './book-file.entity.js';

export class BookFileResponse {
  @ApiProperty({ example: 'success' }) status: string;
  @ApiProperty() message: string;
  @ApiProperty({ type: BookFileEntity }) data: BookFileEntity;
}

export class BookFilesListData {
  @ApiProperty({ type: [BookFileEntity] }) bookFiles: BookFileEntity[];
  @ApiProperty() totalCount: number;
  @ApiProperty() page: number;
  @ApiProperty() limit: number;
  @ApiProperty() totalPages: number;
}

export class BookFilesListResponse {
  @ApiProperty({ example: 'success' }) status: string;
  @ApiProperty() message: string;
  @ApiProperty({ type: BookFilesListData }) data: BookFilesListData;
}

export class DeletedBookFileData {
  @ApiProperty() id: string;
}
export class DeleteBookFileResponse {
  @ApiProperty({ example: 'success' }) status: string;
  @ApiProperty() message: string;
  @ApiProperty({ type: DeletedBookFileData }) data: DeletedBookFileData;
}
