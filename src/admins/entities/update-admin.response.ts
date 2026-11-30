import { ApiProperty } from '@nestjs/swagger';
import { AdminId } from './admin.entity.js';

export class UpdateAdminResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated admin' })
  message: string;

  @ApiProperty({ type: AdminId })
  data: AdminId;

  constructor(partial: Partial<UpdateAdminResponse>) {
    Object.assign(this, partial);
  }
}
