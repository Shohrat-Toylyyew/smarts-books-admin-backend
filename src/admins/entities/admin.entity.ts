import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../generated/prisma/enums.js';

export class Admin {
  @ApiProperty({ type: String, format: 'uuid' })
  id: string;

  @ApiProperty({ type: String })
  username: string;

  @ApiProperty({ type: String })
  fullName: string;

  @ApiProperty({ enum: Role })
  role: Role;

  @ApiProperty({ type: String })
  avatar: string | null;

  @ApiProperty({ type: Boolean })
  status: boolean;

  constructor(partial: Partial<Admin>) {
    Object.assign(this, partial);
  }
}

export class AdminId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<AdminId>) {
    Object.assign(this, partial);
  }
}
