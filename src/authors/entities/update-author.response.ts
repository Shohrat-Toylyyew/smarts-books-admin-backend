import { ApiProperty } from '@nestjs/swagger';
import { AuthorId } from './author.entity.js';

export class UpdateAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated author' })
  message: string;

  @ApiProperty({ type: AuthorId })
  data: AuthorId;

  constructor(partial: Partial<UpdateAuthorResponse>) {
    Object.assign(this, partial);
  }
}
