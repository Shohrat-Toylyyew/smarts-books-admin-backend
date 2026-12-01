import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';
import { IsAfter } from '../../common/decorators/is-after.decorator.js';
import { IsNotFutureYear } from '../../common/decorators/is-not-future-year.decorator.js';

export const AUTHOR_NAME_MAX_LENGTH = 255;

export class CreateAuthorDto {
  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameTk: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameEn: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(AUTHOR_NAME_MAX_LENGTH)
  nameRu: string;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsOptional()
  @IsString()
  authorImage?: string | null;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsOptional()
  @IsString()
  aboutAuthorTk?: string | null;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsOptional()
  @IsString()
  aboutAuthorEn?: string | null;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsOptional()
  @IsString()
  aboutAuthorRu?: string | null;

  @ApiProperty({ type: Number })
  @Type(() => Number)
  @IsInt()
  @IsNotFutureYear()
  birthYear: number;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsAfter('birthYear')
  @IsNotFutureYear()
  deathYear?: number | null;
}
