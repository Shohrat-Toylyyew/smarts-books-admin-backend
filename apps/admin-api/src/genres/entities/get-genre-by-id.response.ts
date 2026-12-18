import { ApiProperty } from '@nestjs/swagger';
import { Genre } from './genre.entity.js';

export class GetGenreByIdResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched genre' })
  message: string;

  @ApiProperty({ type: Genre })
  data: Genre;

  constructor(partial: Partial<GetGenreByIdResponse>) {
    Object.assign(this, partial);
  }
}
