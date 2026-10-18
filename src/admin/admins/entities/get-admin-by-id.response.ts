import { ApiProperty } from '@nestjs/swagger';
import { Admin } from './admin.entity.js';

export class GetAdminByIdResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched admin' })
  message: string;

  @ApiProperty({ type: Admin })
  data: Admin;

  constructor(partial: Partial<GetAdminByIdResponse>) {
    Object.assign(this, partial);
  }
}
