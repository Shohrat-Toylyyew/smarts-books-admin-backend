import { ApiProperty } from '@nestjs/swagger';
import { AuthorId } from './author.entity.js';

export class CreateAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created author' })
  message: string;

  @ApiProperty({ type: AuthorId })
  data: AuthorId;

  constructor(partial: Partial<CreateAuthorResponse>) {
    Object.assign(this, partial);
  }
}
