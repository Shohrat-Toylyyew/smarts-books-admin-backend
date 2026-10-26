import { ApiProperty } from '@nestjs/swagger';
import { Genre } from './genre.entity.js';

export class GenresListData {
  @ApiProperty({ type: [Genre] })
  genres: Genre[];

  @ApiProperty({ example: 42, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<GenresListData>) {
    Object.assign(this, partial);
  }
}

export class GetAllGenresResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched all genres' })
  message: string;

  @ApiProperty({ type: GenresListData })
  data: GenresListData;

  constructor(partial: Partial<GetAllGenresResponse>) {
    Object.assign(this, partial);
  }
}
