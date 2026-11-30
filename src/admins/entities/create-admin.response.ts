import { ApiProperty } from '@nestjs/swagger';
import { AdminId } from './admin.entity.js';

export class CreateAdminResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created admin' })
  message: string;

  @ApiProperty({ type: AdminId })
  data: AdminId;

  constructor(partial: Partial<CreateAdminResponse>) {
    Object.assign(this, partial);
  }
}
