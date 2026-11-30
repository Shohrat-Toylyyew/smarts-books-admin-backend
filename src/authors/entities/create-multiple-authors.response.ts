import { ApiProperty } from '@nestjs/swagger';
import { AuthorId } from './author.entity.js';

export class CreatedAuthorsIdsData {
  @ApiProperty({ type: [AuthorId] })
  authors: AuthorId[];

  @ApiProperty({ type: Number })
  totalCount: number;

  constructor(partial: Partial<CreatedAuthorsIdsData>) {
    Object.assign(this, partial);
  }
}

export class CreateMultipleAuthorsResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created multiple authors' })
  message: string;

  @ApiProperty({ type: CreatedAuthorsIdsData })
  data: CreatedAuthorsIdsData;

  constructor(partial: Partial<CreateMultipleAuthorsResponse>) {
    Object.assign(this, partial);
  }
}
