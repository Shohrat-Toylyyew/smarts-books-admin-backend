import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';
import { Role } from '../../generated/prisma/enums.js';

const USERNAME_MIN = 3;
const USERNAME_MAX = 50;
const FULL_NAME_MIN = 3;
const FULL_NAME_MAX = 200;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;

export const ADMIN_USERNAME = {
  MIN: USERNAME_MIN,
  MAX: USERNAME_MAX
} as const;
export const ADMIN_FULL_NAME = {
  MIN: FULL_NAME_MIN,
  MAX: FULL_NAME_MAX
} as const;
export const ADMIN_PASSWORD = {
  MIN: PASSWORD_MIN,
  MAX: PASSWORD_MAX
} as const;

export class CreateAdminDto {
  @ApiProperty({
    example: 'a_amanow',
    minLength: USERNAME_MIN,
    maxLength: USERNAME_MAX,
    type: 'string'
  })
  @IsString()
  @MinLength(USERNAME_MIN)
  @MaxLength(USERNAME_MAX)
  username: string;

  @ApiProperty({
    example: 'Aman Amanow',
    minLength: FULL_NAME_MIN,
    maxLength: FULL_NAME_MAX,
    description: 'First and last names, like in the passport',
    type: 'string'
  })
  @IsString()
  @MinLength(FULL_NAME_MIN)
  @MaxLength(FULL_NAME_MAX)
  fullName: string;

  @ApiProperty({
    example: 's3cret-p4ssword',
    minLength: PASSWORD_MIN,
    maxLength: PASSWORD_MAX,
    format: 'password',
    type: 'string'
  })
  @IsString()
  @MinLength(PASSWORD_MIN)
  @MaxLength(PASSWORD_MAX)
  password: string;

  @ApiProperty({
    example: Role.ADMIN,
    enum: Role
  })
  @IsEnum(Role)
  role: Role;

  @ApiPropertyOptional({
    example: 'https://example.com/images/admin/aman.jpg',
    description: 'URL or path to admin avatar image',
    type: 'string'
  })
  @IsString()
  @IsOptional()
  avatar?: string;
}
