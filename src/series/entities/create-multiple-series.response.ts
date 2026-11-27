import { ApiProperty } from '@nestjs/swagger';
import { CreatedSerieId } from './create-series.response.js';

export class CreatedSeriesIdsData {
  @ApiProperty({ type: [CreatedSerieId] })
  series: CreatedSerieId[];

  @ApiProperty({ type: 'integer' })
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
