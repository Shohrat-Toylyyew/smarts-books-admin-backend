import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';

const AUTHOR_NAME_MAX_LENGTH = 255;

export class CreateAuthorDto {
  @ApiProperty({
    example: 'Chingiz Aitmatov',
    maxLength: AUTHOR_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameEn: string;

  @ApiProperty({
    example: 'Чингиз Айтматов',
    maxLength: AUTHOR_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameRu: string;

  @ApiProperty({
    example: 'Çingiz Aýtmatow',
    maxLength: AUTHOR_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameTr: string;

  @ApiProperty({
    example: 'Çingiz Aýtmatow',
    maxLength: AUTHOR_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameTk: string;

  @ApiPropertyOptional({
    example: 'https://example.com/authors/aitmatov.jpg',
    nullable: true
  })
  @IsOptional()
  @IsString()
  authorImage?: string | null;

  @ApiPropertyOptional({
    example: 'Kyrgyz author and diplomat.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutAuthorEn?: string | null;

  @ApiPropertyOptional({
    example: 'Киргизский писатель и дипломат.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutAuthorRu?: string | null;

  @ApiPropertyOptional({ example: 'Kırgız yazar ve diplomat.', nullable: true })
  @IsOptional()
  @IsString()
  aboutAuthorTr?: string | null;

  @ApiPropertyOptional({
    example: 'Gyrgyz ýazyjysy we diplomat.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutAuthorTk?: string | null;

  @ApiProperty({ example: 1928, type: 'integer' })
  @Type(() => Number)
  @IsInt()
  birthYear: number;

  @ApiPropertyOptional({ example: 2008, type: 'integer', nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  deathYear?: number | null;
}
