import { ApiProperty } from '@nestjs/swagger';
import { UserId } from './user.entity.js';

export class UpdateUserStatusResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated user status' })
  message: string;

  @ApiProperty({ type: UserId })
  data: UserId;

  constructor(partial: Partial<UpdateUserStatusResponse>) {
    Object.assign(this, partial);
  }
}
