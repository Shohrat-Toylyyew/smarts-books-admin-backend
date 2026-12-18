import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { CreateGenreDto } from './create-genre.dto.js';

export class CreateMultipleGenresDto {
  @ApiProperty({
    type: [CreateGenreDto],
    description: 'Array of genres to create'
  })
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => CreateGenreDto)
  genres: CreateGenreDto[];
}
