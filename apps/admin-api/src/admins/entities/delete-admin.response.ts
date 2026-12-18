import { ApiProperty } from '@nestjs/swagger';
import { AdminId } from './admin.entity.js';

export class DeleteAdminResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted admin' })
  message: string;

  @ApiProperty({ type: AdminId })
  data: AdminId;

  constructor(partial: Partial<DeleteAdminResponse>) {
    Object.assign(this, partial);
  }
}
