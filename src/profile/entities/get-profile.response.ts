import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../generated/prisma/enums.js';

export class ProfileData {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ type: String })
  username: string;

  @ApiProperty({ type: String })
  fullName: string;

  @ApiProperty({ example: Role.ADMIN, enum: Role })
  role: Role;

  @ApiProperty({ type: String, nullable: true })
  avatar: string | null;

  constructor(partial: Partial<ProfileData>) {
    Object.assign(this, partial);
  }
}

export class GetProfileResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched profile' })
  message: string;

  @ApiProperty({ type: ProfileData })
  data: ProfileData;

  constructor(partial: Partial<GetProfileResponse>) {
    Object.assign(this, partial);
  }
}
