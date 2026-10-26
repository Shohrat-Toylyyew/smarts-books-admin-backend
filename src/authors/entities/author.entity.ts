import { ApiProperty } from '@nestjs/swagger';

export class Author {
  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ example: 'Chingiz Aitmatov', maxLength: 255 })
  nameEn: string;

  @ApiProperty({ example: 'Чингиз Айтматов', maxLength: 255 })
  nameRu: string;

  @ApiProperty({ example: 'Çingiz Aýtmatow', maxLength: 255 })
  nameTr: string;

  @ApiProperty({ example: 'Çingiz Aýtmatow', maxLength: 255 })
  nameTk: string;

  @ApiProperty({
    example: 'https://example.com/authors/aitmatov.jpg',
    nullable: true
  })
  authorImage: string | null;

  @ApiProperty({ example: 'Kyrgyz author and diplomat.', nullable: true })
  aboutAuthorEn: string | null;

  @ApiProperty({ example: 'Киргизский писатель и дипломат.', nullable: true })
  aboutAuthorRu: string | null;

  @ApiProperty({ example: 'Kırgız yazar ve diplomat.', nullable: true })
  aboutAuthorTr: string | null;

  @ApiProperty({ example: 'Gyrgyz ýazyjysy we diplomat.', nullable: true })
  aboutAuthorTk: string | null;

  @ApiProperty({ example: 1928, type: 'integer' })
  birthYear: number;

  @ApiProperty({ example: 2008, type: 'integer', nullable: true })
  deathYear: number | null;

  constructor(partial: Partial<Author>) {
    Object.assign(this, partial);
  }
}
