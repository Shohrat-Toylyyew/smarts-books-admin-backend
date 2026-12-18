import { ApiProperty } from '@nestjs/swagger';
import { SERIES_NAME_MAX_LENGTH } from '../dto/create-series.dto.js';

export class Series {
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

  @ApiProperty({ type: String, nullable: true })
  aboutSerieEn: string | null;

  @ApiProperty({ type: String, nullable: true })
  aboutSerieRu: string | null;

  @ApiProperty({ type: String, nullable: true })
  aboutSerieTk: string | null;

  @ApiProperty({ type: Number, nullable: true })
  startYear: number | null;

  @ApiProperty({ type: Number, nullable: true })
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

  constructor(partial: Partial<Series>) {
    Object.assign(this, partial);
  }
}

export class SerieId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<SerieId>) {
    Object.assign(this, partial);
  }
}
