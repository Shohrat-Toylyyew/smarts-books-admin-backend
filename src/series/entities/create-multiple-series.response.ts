import { ApiProperty } from '@nestjs/swagger';
import { SerieId } from './series.entity.js';

export class CreatedSeriesIdsData {
  @ApiProperty({ type: [SerieId] })
  series: SerieId[];

  @ApiProperty({ type: Number })
  totalCount: number;

  constructor(partial: Partial<CreatedSeriesIdsData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple series' })
  message: string;

  @ApiProperty({ type: CreatedSeriesIdsData })
  data: CreatedSeriesIdsData;

  constructor(partial: Partial<CreateMultipleSeriesResponse>) {
    Object.assign(this, partial);
  }
}
