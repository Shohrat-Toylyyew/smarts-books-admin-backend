import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.entity.js';

class UsersListData {
  @ApiProperty({ type: [User] })
  users: User[];

  @ApiProperty({ example: 42, type: 'integer' })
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