import { ApiProperty } from '@nestjs/swagger';
import { GenreId } from './genre.entity.js';

export class UpdateGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated genre' })
  message: string;

  @ApiProperty({ type: GenreId })
  data: GenreId;

  constructor(partial: Partial<UpdateGenreResponse>) {
    Object.assign(this, partial);
  }
}
