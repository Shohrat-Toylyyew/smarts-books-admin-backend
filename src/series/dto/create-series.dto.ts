import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';

const SERIES_NAME_MAX_LENGTH = 255;

export class CreateSeriesDto {
  @ApiProperty({
    example: 'Harry Potter',
    maxLength: SERIES_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(SERIES_NAME_MAX_LENGTH)
  nameEn: string;

  @ApiProperty({
    example: 'Гарри Поттер',
    maxLength: SERIES_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(SERIES_NAME_MAX_LENGTH)
  nameRu: string;

  @ApiProperty({
    example: 'Harry Potter',
    maxLength: SERIES_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(SERIES_NAME_MAX_LENGTH)
  nameTr: string;

  @ApiProperty({
    example: 'Harry Potter',
    maxLength: SERIES_NAME_MAX_LENGTH
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(SERIES_NAME_MAX_LENGTH)
  nameTk: string;

  @ApiPropertyOptional({
    example: 'A series of fantasy novels.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutSerieEn?: string | null;

  @ApiPropertyOptional({
    example: 'Серия фэнтези романов.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutSerieRu?: string | null;

  @ApiPropertyOptional({
    example: 'Fantastik romanlar seriyası.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutSerieTr?: string | null;

  @ApiPropertyOptional({
    example: 'Fantasiýa romanlary serialogasy.',
    nullable: true
  })
  @IsOptional()
  @IsString()
  aboutSerieTk?: string | null;

  @ApiPropertyOptional({ example: 1997, type: 'integer', nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  startYear?: number | null;

  @ApiPropertyOptional({ example: 2007, type: 'integer', nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  endYear?: number | null;

  @ApiPropertyOptional({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid',
    nullable: true
  })
  @IsOptional()
  @IsString()
  authorId?: string | null;
}
