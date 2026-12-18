import { ApiProperty } from '@nestjs/swagger';
import { GenreId } from './genre.entity.js';

export class CreateGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created genre' })
  message: string;

  @ApiProperty({ type: GenreId })
  data: GenreId;

  constructor(partial: Partial<CreateGenreResponse>) {
    Object.assign(this, partial);
  }
}
