import { PartialType } from '@nestjs/swagger';
import { CreateBookFileDto } from './create-book-file.dto.js';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { Status } from '../../generated/prisma/enums.js';

export class UpdateBookFileDto extends PartialType(CreateBookFileDto) {
  @ApiPropertyOptional({
    enum: Status,
    example: Status.ACCEPTED,
    description: 'Set PENDING, ACCEPTED, or BLOCKED'
  })
  @IsOptional()
  @IsEnum(Status)
  status?: Status;

  @ApiPropertyOptional({
    minimum: 0,
    description: 'Administrative correction of download count'
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  downloadCount?: number;
}
