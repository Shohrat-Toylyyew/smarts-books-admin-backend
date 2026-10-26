import { ApiProperty } from '@nestjs/swagger';
import { Author } from './author.entity.js';

export class CreateAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created author' })
  message: string;

  @ApiProperty({ type: Author })
  data: Author;

  constructor(partial: Partial<CreateAuthorResponse>) {
    Object.assign(this, partial);
  }
}
