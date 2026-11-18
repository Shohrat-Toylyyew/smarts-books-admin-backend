// src/series/entities/series-author.entity.ts
import { ApiProperty } from '@nestjs/swagger';

export class SeriesAuthor {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'J.K. Rowling' })
  nameEn: string;

  @ApiProperty({ example: 'Д.К. Роулинг' })
  nameRu: string;

  @ApiProperty({ example: 'J.K. Rowling' })
  nameTr: string;

  @ApiProperty({ example: 'J.K. Rowling' })
  nameTk: string;
}
