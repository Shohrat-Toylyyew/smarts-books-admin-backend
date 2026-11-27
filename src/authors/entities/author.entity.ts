import { ApiProperty } from '@nestjs/swagger';
import { AUTHOR_NAME_MAX_LENGTH } from '../dto/create-author.dto.js';

export class Author {
  @ApiProperty({ type: 'string', format: 'uuid' })
  id: string;

  @ApiProperty({ type: 'string', maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameTk: string;

  @ApiProperty({ type: 'string', maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameEn: string;

  @ApiProperty({ type: 'string', maxLength: AUTHOR_NAME_MAX_LENGTH })
  nameRu: string;

  @ApiProperty({ type: 'string', nullable: true })
  authorImage: string | null;

  @ApiProperty({ type: 'string', nullable: true })
  aboutAuthorTk: string | null;

  @ApiProperty({ type: 'string', nullable: true })
  aboutAuthorEn: string | null;

  @ApiProperty({ type: 'string', nullable: true })
  aboutAuthorRu: string | null;

  @ApiProperty({ type: 'integer' })
  birthYear: number;

  @ApiProperty({ type: 'integer', nullable: true })
  deathYear: number | null;

  constructor(partial: Partial<Author>) {
    Object.assign(this, partial);
  }
}
