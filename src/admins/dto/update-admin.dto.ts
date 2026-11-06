import { PartialType } from '@nestjs/mapped-types';
import {
  ADMIN_FULL_NAME,
  ADMIN_PASSWORD,
  ADMIN_USERNAME,
  CreateAdminDto
} from './create-admin.dto.js';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '../../generated/prisma/enums.js';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';

export class UpdateAdminDto {
  @ApiPropertyOptional({
    example: 'a_amanow',
    minLength: ADMIN_USERNAME.MIN,
    maxLength: ADMIN_USERNAME.MAX,
    type: 'string'
  })
  @IsString()
  @IsOptional()
  @MinLength(ADMIN_USERNAME.MIN)
  @MaxLength(ADMIN_USERNAME.MAX)
  username?: string | undefined;

  @ApiPropertyOptional({
    example: 'Aman Amanow',
    minLength: ADMIN_FULL_NAME.MIN,
    maxLength: ADMIN_FULL_NAME.MAX,
    type: 'string',
    description: 'First and last name of admin'
  })
  @IsString()
  @IsOptional()
  @MinLength(ADMIN_FULL_NAME.MIN)
  @MaxLength(ADMIN_FULL_NAME.MAX)
  fullName?: string | undefined;

  @ApiPropertyOptional({
    example: 's3cret_p4ssword',
    minLength: ADMIN_PASSWORD.MIN,
    maxLength: ADMIN_PASSWORD.MAX,
    format: 'password',
    type: 'string'
  })
  @IsString()
  @IsOptional()
  @MinLength(ADMIN_PASSWORD.MIN)
  @MaxLength(ADMIN_PASSWORD.MAX)
  password?: string | undefined;

  @ApiPropertyOptional({
    example: Role.ADMIN,
    enum: Role
  })
  @IsEnum(Role)
  @IsOptional()
  role?: Role | undefined;

  @ApiPropertyOptional({
    example: true,
    type: 'boolean'
  })
  @IsBoolean()
  @IsOptional()
  status?: boolean | undefined;

  @ApiPropertyOptional({
    example: 'https://example.com/images/admin/aman.jpg',
    type: 'string',
    description: 'Avatar URL or file path'
  })
  @IsString()
  @IsOptional()
  avatar?: string | undefined;
}
