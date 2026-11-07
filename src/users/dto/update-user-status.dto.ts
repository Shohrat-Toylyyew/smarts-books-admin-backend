import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class UpdateUserStatusDto {
  @ApiProperty({
    example: true,
    type: 'boolean'
  })
  @IsBoolean()
  status: boolean;
}
