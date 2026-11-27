import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';

export const AUTHOR_NAME_MAX_LENGTH = 255;

export class CreateAuthorDto {
  @ApiProperty({ type: 'string', maxLength: AUTHOR_NAME_MAX_LENGTH })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameTk: string;

  @ApiProperty({ type: 'string', maxLength: AUTHOR_NAME_MAX_LENGTH })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameEn: string;

  @ApiProperty({ type: 'string', maxLength: AUTHOR_NAME_MAX_LENGTH })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameRu: string;

  @ApiPropertyOptional({ type: 'string', nullable: true })
  @IsOptional()
  @IsString()
  authorImage?: string | null;

  @ApiPropertyOptional({ type: 'string', nullable: true })
  @IsOptional()
  @IsString()
  aboutAuthorTk?: string | null;

  @ApiPropertyOptional({ type: 'string', nullable: true })
  @IsOptional()
  @IsString()
  aboutAuthorEn?: string | null;

  @ApiPropertyOptional({ type: 'string', nullable: true })
  @IsOptional()
  @IsString()
  aboutAuthorRu?: string | null;

  @ApiProperty({ type: 'integer' })
  @Type(() => Number)
  @IsInt()
  birthYear: number;

  @ApiPropertyOptional({ type: 'integer', nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  deathYear?: number | null;
}
