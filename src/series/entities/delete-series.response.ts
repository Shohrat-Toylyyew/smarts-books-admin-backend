import { ApiProperty } from '@nestjs/swagger';
import { SerieId } from './series.entity.js';

export class DeleteSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted series' })
  message: string;

  @ApiProperty({ type: SerieId })
  data: SerieId;

  constructor(partial: Partial<DeleteSeriesResponse>) {
    Object.assign(this, partial);
  }
}
