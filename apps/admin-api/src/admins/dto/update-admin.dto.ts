import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { CreateAdminDto } from './create-admin.dto.js';

export class UpdateAdminDto extends PartialType(CreateAdminDto) {
  @ApiPropertyOptional({
    example: true,
    type: Boolean
  })
  @IsBoolean()
  @IsOptional()
  status?: boolean;
}
