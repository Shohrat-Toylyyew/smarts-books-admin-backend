import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../../generated/prisma/enums.js';

export class Admin {
  @ApiProperty({ example: 'uuid', type: 'string', format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'a_amanow', type: 'string' })
  username: string;

  @ApiProperty({ example: 'Aman Amanow', type: 'string' })
  fullName: string;

  @ApiProperty({ example: Role.ADMIN, enum: Role })
  role: Role;

  @ApiProperty({ example: 'avatar_url', type: 'string' })
  avatar: string | null;

  @ApiProperty({ example: true, type: 'boolean' })
  status: boolean;

  constructor(partial: Partial<Admin>) {
    Object.assign(this, partial);
  }
}
