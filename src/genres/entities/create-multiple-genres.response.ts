import { ApiProperty } from '@nestjs/swagger';
import { Genre } from './genre.entity.js';

export class MultipleGenresData {
  @ApiProperty({ type: [Genre] })
  genres: Genre[];

  @ApiProperty({ example: 3, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<MultipleGenresData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleGenresResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple genres' })
  message: string;

  @ApiProperty({ type: MultipleGenresData })
  data: MultipleGenresData;

  constructor(partial: Partial<CreateMultipleGenresResponse>) {
    Object.assign(this, partial);
  }
}
