import { ApiProperty } from '@nestjs/swagger';
import { SerieId } from './series.entity.js';

export class UpdateSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated series' })
  message: string;

  @ApiProperty({ type: SerieId })
  data: SerieId;

  constructor(partial: Partial<UpdateSeriesResponse>) {
    Object.assign(this, partial);
  }
}
