import { ApiProperty } from '@nestjs/swagger';
import { Author } from './author.entity.js';

export class GetAuthorByIdResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched author' })
  message: string;

  @ApiProperty({ type: Author })
  data: Author;

  constructor(partial: Partial<GetAuthorByIdResponse>) {
    Object.assign(this, partial);
  }
}
