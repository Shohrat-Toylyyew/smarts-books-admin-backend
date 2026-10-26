import { ApiProperty } from '@nestjs/swagger';
import { Admin } from './admin.entity.js';

export class UpdateAdminResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated admin' })
  message: string;

  @ApiProperty({ type: Admin })
  data: Admin;

  constructor(partial: Partial<UpdateAdminResponse>) {
    Object.assign(this, partial);
  }
}
