import { ApiProperty } from '@nestjs/swagger';

export class Genre {
  @ApiProperty({ example: 1, type: 'integer' })
  id: number;

  @ApiProperty({ example: 'Science Fiction', maxLength: 150 })
  nameEn: string;

  @ApiProperty({ example: 'Научная фантастика', maxLength: 150 })
  nameRu: string;

  @ApiProperty({ example: 'Ylmy fantastika', maxLength: 150 })
  nameTr: string;

  @ApiProperty({ example: 'Ylmy fantastika', maxLength: 150 })
  nameTk: string;

  constructor(partial: Partial<Genre>) {
    Object.assign(this, partial);
  }
}
