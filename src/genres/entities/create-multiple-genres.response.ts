import { ApiProperty } from '@nestjs/swagger';
import { CreatedGenreId } from './create-genre.response.js';

export class CreatedGenresIdsData {
  @ApiProperty({ type: [CreatedGenreId] })
  genres: CreatedGenreId[];

  @ApiProperty({ type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<CreatedGenresIdsData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleGenresResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple genres' })
  message: string;

  @ApiProperty({ type: CreatedGenresIdsData })
  data: CreatedGenresIdsData;

  constructor(partial: Partial<CreateMultipleGenresResponse>) {
    Object.assign(this, partial);
  }
}
