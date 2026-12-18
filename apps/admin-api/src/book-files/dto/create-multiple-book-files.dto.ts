import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { CreateBookFileDto } from './create-book-file.dto.js';

export class CreateMultipleBookFilesDto {
  @ApiProperty({
    type: [CreateBookFileDto],
    description: 'Array of book files to create'
  })
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => CreateBookFileDto)
  books: CreateBookFileDto[];
}
