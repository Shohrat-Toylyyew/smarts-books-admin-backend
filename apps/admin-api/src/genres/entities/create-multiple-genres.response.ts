import { ApiProperty } from '@nestjs/swagger';
import { GenreId } from './genre.entity.js';

export class CreatedGenresIdsData {
  @ApiProperty({ type: [GenreId] })
  genres: GenreId[];

  @ApiProperty({ type: Number })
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
