import { ApiProperty } from '@nestjs/swagger';
import { SERIES_NAME_MAX_LENGTH } from '../dto/create-series.dto.js';

export class SeriesListItem {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ type: String, maxLength: SERIES_NAME_MAX_LENGTH })
  nameEn: string;

  @ApiProperty({ type: String, maxLength: SERIES_NAME_MAX_LENGTH })
  nameRu: string;

  @ApiProperty({ type: String, maxLength: SERIES_NAME_MAX_LENGTH })
  nameTk: string;

  @ApiProperty({ type: 'integer', nullable: true })
  startYear: number | null;

  @ApiProperty({ type: 'integer', nullable: true })
  endYear: number | null;

  @ApiProperty({
    type: String,
    format: 'uuid',
    nullable: true
  })
  authorId: string | null;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;

  constructor(partial: Partial<SeriesListItem>) {
    Object.assign(this, partial);
  }
}
