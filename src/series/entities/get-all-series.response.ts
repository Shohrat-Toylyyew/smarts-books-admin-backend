import { ApiProperty } from '@nestjs/swagger';
import { SeriesListItem } from './series-list-item.entity.js';

export class SeriesListData {
  @ApiProperty({ type: [SeriesListItem] })
  series: SeriesListItem[];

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
