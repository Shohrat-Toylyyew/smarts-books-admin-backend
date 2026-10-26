import { ApiProperty } from '@nestjs/swagger';
import { Author } from './author.entity.js';

export class UpdateAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated author' })
  message: string;

  @ApiProperty({ type: Author })
  data: Author;

  constructor(partial: Partial<UpdateAuthorResponse>) {
    Object.assign(this, partial);
  }
}
