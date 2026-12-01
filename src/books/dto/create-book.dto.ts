import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';
import { IsNotFutureYear } from '../../common/decorators/is-not-future-year.decorator.js';

export const BOOK_NAME_MAX_LENGTH = 255;

export class CreateBookDto {
  @ApiProperty({
    type: String,
    maxLength: BOOK_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(BOOK_NAME_MAX_LENGTH)
  nameEn: string;

  @ApiProperty({
    type: String,
    maxLength: BOOK_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(BOOK_NAME_MAX_LENGTH)
  nameRu: string;

  @ApiProperty({
    type: String,
    maxLength: BOOK_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(BOOK_NAME_MAX_LENGTH)
  nameTk: string;

  @ApiPropertyOptional({
    type: String,
    nullable: true
  })
  @IsOptional()
  @IsString()
  coverImage?: string | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutBookEn?: string | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutBookRu?: string | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutBookTk?: string | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsNotFutureYear()
  publishYear?: number | null;

  @ApiPropertyOptional({
    type: String,
    format: 'uuid',
    nullable: true
  })
  @IsOptional()
  @IsString()
  serieId?: string | null;

  @ApiPropertyOptional({
    type: String,
    format: 'uuid',
    nullable: true
  })
  @IsOptional()
  @IsString()
  authorId?: string | null;

  @ApiPropertyOptional({ type: [Number], nullable: true })
  @IsOptional()
  @ArrayNotEmpty()
  @IsArray()
  @Type(() => Number)
  @IsInt({ each: true })
  genres?: number[] | null;
}
