import { ApiProperty } from '@nestjs/swagger';
import { Series } from './series.entity.js';

export class MultipleSeriesData {
  @ApiProperty({ type: [Series] })
  series: Series[];

  @ApiProperty({ example: 3, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<MultipleSeriesData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple series' })
  message: string;

  @ApiProperty({ type: MultipleSeriesData })
  data: MultipleSeriesData;

  constructor(partial: Partial<CreateMultipleSeriesResponse>) {
    Object.assign(this, partial);
  }
}
