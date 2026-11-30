import { ApiProperty } from '@nestjs/swagger';
import { BOOK_NAME_MAX_LENGTH } from '../dto/create-book.dto.js';

export class Book {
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

  @ApiProperty({
    type: String,
    nullable: true
  })
  aboutBookEn: string | null;

  @ApiProperty({
    type: String,
    nullable: true
  })
  aboutBookRu: string | null;

  @ApiProperty({
    type: String,
    nullable: true
  })
  aboutBookTk: string | null;

  @ApiProperty({ type: Number, nullable: true })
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

  constructor(partial: Partial<Book>) {
    Object.assign(this, partial);
  }
}

export class BookId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<BookId>) {
    Object.assign(this, partial);
  }
}
