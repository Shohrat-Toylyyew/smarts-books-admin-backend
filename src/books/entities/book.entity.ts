import { ApiProperty } from '@nestjs/swagger';

export class Book {
  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ example: '1984', maxLength: 255 })
  nameEn: string;

  @ApiProperty({ example: '1984', maxLength: 255 })
  nameRu: string;

  @ApiProperty({ example: '1984', maxLength: 255 })
  nameTr: string;

  @ApiProperty({ example: '1984', maxLength: 255 })
  nameTk: string;

  @ApiProperty({
    example: 'https://example.com/books/1984.jpg',
    nullable: true
  })
  coverImage: string | null;

  @ApiProperty({
    example: 'A dystopian social science fiction novel.',
    nullable: true
  })
  aboutBookEn: string | null;

  @ApiProperty({
    example: 'Антиутопический роман.',
    nullable: true
  })
  aboutBookRu: string | null;

  @ApiProperty({
    example: 'A distopik bilim kurgu roman.',
    nullable: true
  })
  aboutBookTr: string | null;

  @ApiProperty({
    example: 'Bir dystopiýa roman.',
    nullable: true
  })
  aboutBookTk: string | null;

  @ApiProperty({ example: 1949, type: 'integer', nullable: true })
  publishYear: number | null;

  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid',
    nullable: true
  })
  serieId: string | null;

  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid',
    nullable: true
  })
  authorId: string | null;

  @ApiProperty({ example: [1, 2], type: [Number], nullable: true })
  genreIds: number[] | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: Partial<Book>) {
    Object.assign(this, partial);
  }
}
