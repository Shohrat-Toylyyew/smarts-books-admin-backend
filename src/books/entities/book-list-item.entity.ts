import { ApiProperty } from '@nestjs/swagger';
import { BOOK_NAME_MAX_LENGTH } from '../dto/create-book.dto.js';

export class BookListItem {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ type: String, maxLength: BOOK_NAME_MAX_LENGTH })
  nameEn: string;

  @ApiProperty({ type: String, maxLength: BOOK_NAME_MAX_LENGTH })
  nameRu: string;

  @ApiProperty({ type: String, maxLength: BOOK_NAME_MAX_LENGTH })
  nameTk: string;

  @ApiProperty({
    type: String,
    nullable: true
  })
  coverImage: string | null;

  @ApiProperty({ type: 'integer', nullable: true })
  publishYear: number | null;

  @ApiProperty({
    type: String,
    format: 'uuid',
    nullable: true
  })
  serieId: string | null;

  @ApiProperty({
    type: String,
    format: 'uuid',
    nullable: true
  })
  authorId: string | null;

  @ApiProperty({ type: [Number], nullable: true })
  genres: number[] | null;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;

  constructor(partial: Partial<BookListItem>) {
    Object.assign(this, partial);
  }
}
