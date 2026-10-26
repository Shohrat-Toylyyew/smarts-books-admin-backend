import { ApiProperty } from '@nestjs/swagger';
import { Genre } from './genre.entity.js';

export class UpdateGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated genre' })
  message: string;

  @ApiProperty({ type: Genre })
  data: Genre;

  constructor(partial: Partial<UpdateGenreResponse>) {
    Object.assign(this, partial);
  }
}
