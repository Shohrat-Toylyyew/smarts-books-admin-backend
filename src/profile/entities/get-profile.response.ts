import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../generated/prisma/enums.js';

export class ProfileData {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid'
  })
  id: string;

  @ApiProperty({ example: 'admin_user' })
  username: string;

  @ApiProperty({ example: 'Aman Amanow' })
  fullName: string;

  @ApiProperty({ example: Role.ADMIN, enum: Role })
  role: Role;

  @ApiProperty({ example: 'https://example.com/avatar.jpg', nullable: true })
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
