import { ApiProperty } from '@nestjs/swagger';
import { AuthorId } from './author.entity.js';

export class DeleteAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted author' })
  message: string;

  @ApiProperty({ type: AuthorId })
  data: AuthorId;

  constructor(partial: Partial<DeleteAuthorResponse>) {
    Object.assign(this, partial);
  }
}
