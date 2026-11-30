import { PartialType } from '@nestjs/swagger';
import { CreateBookFileDto } from './create-book-file.dto.js';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { FileStatus } from '../../generated/prisma/enums.js';

export class UpdateBookFileDto extends PartialType(CreateBookFileDto) {
  @ApiPropertyOptional({
    enum: FileStatus,
    example: FileStatus.ACCEPTED,
    description: 'Set PENDING, ACCEPTED, or BLOCKED'
  })
  @IsOptional()
  @IsEnum(FileStatus)
  status?: FileStatus;

  @ApiPropertyOptional({
    minimum: 0,
    type: Number,
    description: 'Administrative correction of download count'
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  downloadCount?: number;
}
