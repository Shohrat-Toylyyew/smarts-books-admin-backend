import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { CreateAuthorDto } from './create-author.dto.js';

export class CreateMultipleAuthorsDto {
  @ApiProperty({
    type: [CreateAuthorDto],
    description: 'Array of authors to create'
  })
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => CreateAuthorDto)
  authors: CreateAuthorDto[];
}
