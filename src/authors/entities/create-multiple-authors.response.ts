import { ApiProperty } from '@nestjs/swagger';
import { CreatedAuthorId } from './create-author.response.js';

export class CreatedAuthorsIdsData {
  @ApiProperty({ type: [CreatedAuthorId] })
  authors: CreatedAuthorId[];

  @ApiProperty({ type: 'integer' })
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
