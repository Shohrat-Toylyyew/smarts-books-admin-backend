import { ApiProperty } from '@nestjs/swagger';
import { Series } from './series.entity.js';

export class GetSeriesByIdResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched series' })
  message: string;

  @ApiProperty({ type: Series })
  data: Series;

  constructor(partial: Partial<GetSeriesByIdResponse>) {
    Object.assign(this, partial);
  }
}
