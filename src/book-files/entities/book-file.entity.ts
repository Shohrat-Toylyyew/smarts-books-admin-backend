import { ApiProperty } from '@nestjs/swagger';
import { BookFormat, FileStatus } from '../../generated/prisma/enums.js';

export class BookFileEntity {
  @ApiProperty() id: string;
  @ApiProperty() fileUrl: string;
  @ApiProperty({ type: 'integer', format: 'int64' }) fileSizeByte: number;
  @ApiProperty({ enum: BookFormat }) format: BookFormat;
  @ApiProperty() language: string;
  @ApiProperty({ enum: FileStatus }) status: FileStatus;
  @ApiProperty() downloadCount: number;
  @ApiProperty() bookId: string;
  @ApiProperty() uploaderId: string;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;
}
