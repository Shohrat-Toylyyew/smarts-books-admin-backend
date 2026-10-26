import { ApiProperty } from '@nestjs/swagger';
import { Admin } from './admin.entity.js';

export class CreateAdminResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created admin' })
  message: string;

  @ApiProperty({ type: Admin })
  data: Admin;

  constructor(partial: Partial<CreateAdminResponse>) {
    Object.assign(this, partial);
  }
}
