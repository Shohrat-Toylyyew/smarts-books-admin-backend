import { ApiProperty } from '@nestjs/swagger';
import { GENRE_NAME_MAX } from '../dto/create-genre.dto.js';

export class Genre {
  @ApiProperty({ type: 'integer' })
  id: number;

  @ApiProperty({ type: 'string', maxLength: GENRE_NAME_MAX })
  nameEn: string;

  @ApiProperty({ type: 'string', maxLength: GENRE_NAME_MAX })
  nameRu: string;

  @ApiProperty({ type: 'string', maxLength: GENRE_NAME_MAX })
  nameTk: string;

  constructor(partial: Partial<Genre>) {
    Object.assign(this, partial);
  }
}
