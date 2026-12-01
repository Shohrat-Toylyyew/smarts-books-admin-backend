import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';
import { IsAfterOrEqual } from '../../common/decorators/is-after-or-equal.decorator.js';
import { IsNotFutureYear } from '../../common/decorators/is-not-future-year.decorator.js';

export const SERIES_NAME_MAX_LENGTH = 255;

export class CreateSeriesDto {
  @ApiProperty({
    type: String,
    maxLength: SERIES_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(SERIES_NAME_MAX_LENGTH)
  nameEn: string;

  @ApiProperty({
    type: String,
    maxLength: SERIES_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(SERIES_NAME_MAX_LENGTH)
  nameRu: string;

  @ApiProperty({
    type: String,
    maxLength: SERIES_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(SERIES_NAME_MAX_LENGTH)
  nameTk: string;

  @ApiPropertyOptional({
    type: String,
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutSerieEn?: string | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutSerieRu?: string | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutSerieTk?: string | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsNotFutureYear()
  startYear?: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsAfterOrEqual('startYear')
  @IsNotFutureYear()
  endYear?: number | null;

  @ApiPropertyOptional({
    type: String,
    format: 'uuid',
    nullable: true
  })
  @IsOptional()
  @IsString()
  authorId?: string | null;
}
