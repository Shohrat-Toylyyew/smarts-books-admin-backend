import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.entity.js';

export class UpdateUserStatusResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated user status' })
  message: string;

  @ApiProperty({ type: User })
  data: User;

  constructor(partial: Partial<UpdateUserStatusResponse>) {
    Object.assign(this, partial);
  }
}