import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.entity.js';

export class UsersListData {
  @ApiProperty({ type: [User] })
  users: User[];

  @ApiProperty({ type: Number })
  totalCount: number;

  constructor(partial: Partial<UsersListData>) {
    Object.assign(this, partial);
  }
}

export class GetAllUsersResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched all users' })
  message: string;

  @ApiProperty({ type: UsersListData })
  data: UsersListData;

  constructor(partial: Partial<GetAllUsersResponse>) {
    Object.assign(this, partial);
  }
}
