import { ApiProperty } from '@nestjs/swagger';
import { Genre } from './genre.entity.js';

export class CreateGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created genre' })
  message: string;

  @ApiProperty({ type: Genre })
  data: Genre;

  constructor(partial: Partial<CreateGenreResponse>) {
    Object.assign(this, partial);
  }
}
