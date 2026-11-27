import { ApiProperty } from '@nestjs/swagger';
import { AUTHOR_NAME_MAX_LENGTH } from '../dto/create-author.dto.js';

export class AuthorListItem {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameEn: string;

  @ApiProperty({ maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameRu: string;

  @ApiProperty({ maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameTk: string;

  @ApiProperty({ nullable: true })
  authorImage: string | null;

  @ApiProperty({ type: 'integer' })
  birthYear: number;

  @ApiProperty({ type: 'integer', nullable: true })
  deathYear: number | null;

  constructor(partial: Partial<AuthorListItem>) {
    Object.assign(this, partial);
  }
}
