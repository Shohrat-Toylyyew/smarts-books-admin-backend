import { ApiProperty } from '@nestjs/swagger';
import { Series } from './series.entity.js';

export class CreateSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created series' })
  message: string;

  @ApiProperty({ type: Series })
  data: Series;

  constructor(partial: Partial<CreateSeriesResponse>) {
    Object.assign(this, partial);
  }
}
