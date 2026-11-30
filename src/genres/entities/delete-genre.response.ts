import { ApiProperty } from '@nestjs/swagger';
import { GenreId } from './genre.entity.js';

export class DeleteGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted genre' })
  message: string;

  @ApiProperty({ type: GenreId })
  data: GenreId;

  constructor(partial: Partial<DeleteGenreResponse>) {
    Object.assign(this, partial);
  }
}
