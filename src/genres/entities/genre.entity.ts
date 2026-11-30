import { ApiProperty } from '@nestjs/swagger';
import { GENRE_NAME_MAX } from '../dto/create-genre.dto.js';

export class Genre {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: GENRE_NAME_MAX })
  nameEn: string;

  @ApiProperty({ type: String, maxLength: GENRE_NAME_MAX })
  nameRu: string;

  @ApiProperty({ type: String, maxLength: GENRE_NAME_MAX })
  nameTk: string;

  constructor(partial: Partial<Genre>) {
    Object.assign(this, partial);
  }
}

export class GenreId {
  @ApiProperty({
    type: Number
  })
  id: number;

  constructor(partial: Partial<GenreId>) {
    Object.assign(this, partial);
  }
}
