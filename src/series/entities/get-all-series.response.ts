import { ApiProperty } from '@nestjs/swagger';
import { Series } from './series.entity.js';

export class SeriesListData {
  @ApiProperty({ type: [Series] })
  series: Series[];

  @ApiProperty({ example: 42, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<SeriesListData>) {
    Object.assign(this, partial);
  }
}

export class GetAllSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched all series' })
  message: string;

  @ApiProperty({ type: SeriesListData })
  data: SeriesListData;

  constructor(partial: Partial<GetAllSeriesResponse>) {
    Object.assign(this, partial);
  }
}
