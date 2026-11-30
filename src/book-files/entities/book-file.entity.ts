import { ApiProperty } from '@nestjs/swagger';
import {
  BookFormat,
  FileStatus,
  Language
} from '../../generated/prisma/enums.js';
import { IsEnum, IsOptional } from 'class-validator';

export class BookFile {
  @ApiProperty({ type: String, format: 'uuid' })
  id: string;

  @ApiProperty({ type: String })
  fileUrl: string;

  @ApiProperty({ type: BigInt, format: 'int64' })
  fileSizeByte: bigint;

  @ApiProperty({ enum: BookFormat })
  @IsEnum(BookFormat)
  format: BookFormat;

  @ApiProperty({ enum: Language, nullable: true })
  @IsOptional()
  language: Language | null;

  @ApiProperty({ enum: FileStatus })
  status: FileStatus;

  @ApiProperty({ type: Number })
  downloadCount: number;

  @ApiProperty({
    type: String,
    format: 'uuid',
    nullable: true
  })
  bookId: string | null;

  @ApiProperty({
    type: String,
    format: 'uuid',
    nullable: true
  })
  uploaderId: string | null;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;

  constructor(partial: Partial<BookFile>) {
    Object.assign(this, partial);
  }
}

export class BookFileId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<BookFileId>) {
    Object.assign(this, partial);
  }
}
