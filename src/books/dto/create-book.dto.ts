import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';

export const BOOK_NAME_MAX_LENGTH = 255;

export class CreateBookDto {
  @ApiProperty({
    example: '1984',
    maxLength: BOOK_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(BOOK_NAME_MAX_LENGTH)
  nameEn: string;

  @ApiProperty({
    example: '1984',
    maxLength: BOOK_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(BOOK_NAME_MAX_LENGTH)
  nameRu: string;

  @ApiProperty({
    example: '1984',
    maxLength: BOOK_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(BOOK_NAME_MAX_LENGTH)
  nameTr: string;

  @ApiProperty({
    example: '1984',
    maxLength: BOOK_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(BOOK_NAME_MAX_LENGTH)
  nameTk: string;

  @ApiPropertyOptional({
    example: 'https://example.com/books/1984.jpg',
    nullable: true
  })
  @IsOptional()
  @IsString()
  coverImage?: string | null;

  @ApiPropertyOptional({
    example: 'A dystopian social science fiction novel.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutBookEn?: string | null;

  @ApiPropertyOptional({
    example: 'Антиутопический роман.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutBookRu?: string | null;

  @ApiPropertyOptional({
    example: 'A distopik bilim kurgu roman.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutBookTr?: string | null;

  @ApiPropertyOptional({
    example: 'Bir dystopiýa roman.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutBookTk?: string | null;

  @ApiPropertyOptional({ example: 1949, type: 'integer', nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  publishYear?: number | null;

  @ApiPropertyOptional({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid',
    nullable: true
  })
  @IsOptional()
  @IsString()
  serieId?: string | null;

  @ApiPropertyOptional({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid',
    nullable: true
  })
  @IsOptional()
  @IsString()
  authorId?: string | null;

  @ApiPropertyOptional({ example: [1, 2], type: [Number], nullable: true })
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsInt({ each: true })
  genres?: number[] | null;
}
