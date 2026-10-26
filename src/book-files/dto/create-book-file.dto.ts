import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
  MaxLength
} from 'class-validator';
import { BookFormat, Language } from '../../generated/prisma/enums.js';

export class CreateBookFileDto {
  @ApiProperty({ example: 'https://example.com/uploads/files/example.pdf' })
  @IsString()
  @MaxLength(2048)
  fileUrl: string;

  @ApiProperty({
    example: 1048576,
    minimum: 1,
    description: 'File size in bytes'
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  fileSizeByte: number;

  @ApiProperty({ enum: BookFormat, example: BookFormat.PDF })
  @IsEnum(BookFormat)
  format: BookFormat;

  @ApiPropertyOptional({ enum: Language, example: Language.EN })
  @IsOptional()
  @IsEnum(Language)
  @MaxLength(20)
  language: Language;

  @ApiProperty({
    format: 'uuid',
    example: 'f6a3d6e1-58c1-4b2f-8d9f-3fcb1bdb1b11'
  })
  @IsUUID()
  @IsOptional()
  bookId?: string;

  @ApiProperty({
    format: 'uuid',
    example: 'c5b9f83a-a1b2-4b13-9e23-3a10f8d95d70'
  })
  @IsUUID()
  @IsOptional()
  uploaderId?: string;
}
