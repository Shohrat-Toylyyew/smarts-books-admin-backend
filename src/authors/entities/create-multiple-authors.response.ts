import { ApiProperty } from '@nestjs/swagger';
import { Author } from './author.entity.js';

export class MultipleAuthorsData {
  @ApiProperty({ type: [Author] })
  authors: Author[];

  @ApiProperty({ example: 3, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<MultipleAuthorsData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleAuthorsResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple authors' })
  message: string;

  @ApiProperty({ type: MultipleAuthorsData })
  data: MultipleAuthorsData;

  constructor(partial: Partial<CreateMultipleAuthorsResponse>) {
    Object.assign(this, partial);
  }
}
