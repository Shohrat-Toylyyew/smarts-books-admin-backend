import { ApiProperty } from '@nestjs/swagger';
import { AUTHOR_NAME_MAX_LENGTH } from '../dto/create-author.dto.js';

export class Author {
  @ApiProperty({ type: String, format: 'uuid' })
  id: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameTk: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameEn: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameRu: string;

  @ApiProperty({ type: String, nullable: true })
  authorImage: string | null;

  @ApiProperty({ type: String, nullable: true })
  aboutAuthorTk: string | null;

  @ApiProperty({ type: String, nullable: true })
  aboutAuthorEn: string | null;

  @ApiProperty({ type: String, nullable: true })
  aboutAuthorRu: string | null;

  @ApiProperty({ type: Number })
  birthYear: number;

  @ApiProperty({ type: Number, nullable: true })
  deathYear: number | null;

  constructor(partial: Partial<Author>) {
    Object.assign(this, partial);
  }
}

export class AuthorId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<AuthorId>) {
    Object.assign(this, partial);
  }
}
