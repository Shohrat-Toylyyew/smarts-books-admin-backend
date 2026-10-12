import { ApiProperty } from '@nestjs/swagger';
import { Admin } from './admin.entity.js';

export class AdminsListData {
  @ApiProperty({ type: [Admin] })
  admins: Admin[];

  @ApiProperty({ example: 42, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<AdminsListData>) {
    Object.assign(this, partial);
  }
}

export class GetAllAdminsResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched all admins' })
  message: string;

  @ApiProperty({ type: AdminsListData })
  data: AdminsListData;

  constructor(partial: Partial<GetAllAdminsResponse>) {
    Object.assign(this, partial);
  }
}
