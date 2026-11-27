import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, MaxLength, MinLength } from 'class-validator';

export const GENRE_NAME_MAX = 150;

function trimString(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

export class CreateGenreDto {
  @ApiProperty({
    type: 'string',
    minLength: 1,
    maxLength: GENRE_NAME_MAX
  })
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(1)
  @MaxLength(GENRE_NAME_MAX)
  nameTk: string;

  @ApiProperty({
    type: 'string',
    minLength: 1,
    maxLength: GENRE_NAME_MAX
  })
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(1)
  @MaxLength(GENRE_NAME_MAX)
  nameEn: string;

  @ApiProperty({
    type: 'string',
    minLength: 1,
    maxLength: GENRE_NAME_MAX
  })
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(1)
  @MaxLength(GENRE_NAME_MAX)
  nameRu: string;
}
