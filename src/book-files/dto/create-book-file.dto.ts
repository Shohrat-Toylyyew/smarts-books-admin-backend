import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Min
} from 'class-validator';
import { BookFormat, Language } from '../../generated/prisma/enums.js';

export class CreateBookFileDto {
  @ApiProperty({ type: String })
  @IsString()
  fileUrl: string;

  @ApiProperty({
    type: Number,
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
  language?: Language | null;

  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  @IsUUID()
  @IsOptional()
  bookId?: string | null;

  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  @IsUUID()
  @IsOptional()
  uploaderId?: string | null;
}
