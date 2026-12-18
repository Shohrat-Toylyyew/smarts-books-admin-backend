import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.entity.js';

export class GetUserByIdResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched user' })
  message: string;

  @ApiProperty({ type: User })
  data: User;

  constructor(partial: Partial<GetUserByIdResponse>) {
    Object.assign(this, partial);
  }
}
