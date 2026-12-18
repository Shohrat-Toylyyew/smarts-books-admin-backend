import { ApiProperty } from '@nestjs/swagger';
import { AUTHOR_NAME_MAX_LENGTH } from '../dto/create-author.dto.js';

export class AuthorListItem {
  @ApiProperty({ type: String, format: 'uuid' })
  id: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameEn: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameRu: string;

  @ApiProperty({ type: String, maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameTk: string;

  @ApiProperty({ type: String, nullable: true })
  authorImage: string | null;

  @ApiProperty({ type: Number })
  birthYear: number;

  @ApiProperty({ type: Number, nullable: true })
  deathYear: number | null;

  constructor(partial: Partial<AuthorListItem>) {
    Object.assign(this, partial);
  }
}
