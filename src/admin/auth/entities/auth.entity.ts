import { ApiProperty } from '@nestjs/swagger';

export class Auth {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description:
      'JWT access token for the admin panel, valid for 1 day; send it as `Authorization: Bearer <token>`'
  })
  token: string;

  constructor(partial: Partial<Auth>) {
    Object.assign(this, partial);
  }
}
