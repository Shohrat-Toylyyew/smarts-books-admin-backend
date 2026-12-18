import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { CreateBookDto } from './create-book.dto.js';

export class CreateMultipleBooksDto {
  @ApiProperty({
    type: [CreateBookDto],
    description: 'Array of books to create'
  })
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => CreateBookDto)
  books: CreateBookDto[];
}
