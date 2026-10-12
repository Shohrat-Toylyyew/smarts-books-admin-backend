import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, MaxLength, MinLength } from 'class-validator';
import { Role } from '../../../generated/prisma/enums.js';

const USERNAME_MIN = 3;
const USERNAME_MAX = 50;
const FULL_NAME_MIN = 3;
const FULL_NAME_MAX = 200;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;

export class CreateAdminDto {
  @ApiProperty({
    example: 'a_amanow',
    minLength: USERNAME_MIN,
    maxLength: USERNAME_MAX
  })
  @IsString()
  @MinLength(USERNAME_MIN)
  @MaxLength(USERNAME_MAX)
  username: string;

  @ApiProperty({
    example: 'Aman Amanow',
    minLength: FULL_NAME_MIN,
    maxLength: FULL_NAME_MAX,
    description: 'First and last names, like in the passport'
  })
  @IsString()
  @MinLength(FULL_NAME_MIN)
  @MaxLength(FULL_NAME_MAX)
  fullName: string;

  @ApiProperty({
    example: 's3cret-p4ssword',
    minLength: PASSWORD_MIN,
    maxLength: PASSWORD_MAX,
    format: 'password'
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
}
