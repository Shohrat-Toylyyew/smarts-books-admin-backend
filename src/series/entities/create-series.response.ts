import { ApiProperty } from '@nestjs/swagger';
import { SerieId } from './series.entity.js';

export class CreateSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created series' })
  message: string;

  @ApiProperty({ type: SerieId })
  data: SerieId;

  constructor(partial: Partial<CreateSeriesResponse>) {
    Object.assign(this, partial);
  }
}
