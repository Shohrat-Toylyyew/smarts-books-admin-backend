import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SeriesAuthor } from './series-author.entity.js';

export class SeriesListItem {
  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ example: 'Harry Potter', maxLength: 255 })
  nameEn: string;

  @ApiProperty({ example: 'Гарри Поттер', maxLength: 255 })
  nameRu: string;

  @ApiProperty({ example: 'Harry Potter', maxLength: 255 })
  nameTr: string;

  @ApiProperty({ example: 'Harry Potter', maxLength: 255 })
  nameTk: string;

  @ApiProperty({ example: 1997, type: 'integer', nullable: true })
  startYear: number | null;

  @ApiProperty({ example: 2007, type: 'integer', nullable: true })
  endYear: number | null;

  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid',
    nullable: true
  })
  authorId: string | null;

  @ApiPropertyOptional({ type: () => SeriesAuthor, nullable: true })
  author?: SeriesAuthor | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: Partial<SeriesListItem>) {
    Object.assign(this, partial);
  }
}
