import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Series {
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

  @ApiProperty({ example: 'A series of fantasy novels.', nullable: true })
  aboutSerieEn: string | null;

  @ApiProperty({ example: 'Серия фэнтези романов.', nullable: true })
  aboutSerieRu: string | null;

  @ApiProperty({ example: 'Fantastik romanlar seriyası.', nullable: true })
  aboutSerieTr: string | null;

  @ApiProperty({ example: 'Fantasiýa romanlary serialogasy.', nullable: true })
  aboutSerieTk: string | null;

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

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: Partial<Series>) {
    Object.assign(this, partial);
  }
}
