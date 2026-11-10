import { ApiProperty } from '@nestjs/swagger';
import {
  BookFormat,
  FileStatus,
  Language
} from '../../generated/prisma/enums.js';
import { IsEnum, IsOptional } from 'class-validator';

export class BookFile {
  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ example: 'https://example.com/books/1984.pdf' })
  fileUrl: string;

  @ApiProperty({ type: 'integer', format: 'int64' })
  fileSizeByte: number;

  @ApiProperty({ enum: BookFormat })
  @IsEnum(BookFormat)
  format: BookFormat;

  @ApiProperty({ enum: Language, nullable: true })
  @IsOptional()
  language: Language | null;

  @ApiProperty({ enum: FileStatus })
  status: FileStatus;

  @ApiProperty()
  downloadCount: number;

  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  bookId: string | null;

  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  uploaderId: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: Partial<BookFile>) {
    Object.assign(this, partial);
  }
}
