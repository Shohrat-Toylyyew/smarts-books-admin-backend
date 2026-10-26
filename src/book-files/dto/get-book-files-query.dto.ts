import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  MaxLength
} from 'class-validator';
import { BookFormat, Status } from '../../generated/prisma/enums.js';

export class GetBookFilesQueryDto {
  @ApiPropertyOptional({ minimum: 1, default: 1, type: 'integer' })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({
    minimum: 1,
    maximum: 100,
    default: 20,
    type: 'integer'
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 20;

  @ApiPropertyOptional({ description: 'Filter by book ID' })
  @IsOptional()
  @IsString()
  @MaxLength(36)
  bookId?: string;

  @ApiPropertyOptional({ enum: Status })
  @IsOptional()
  @IsEnum(Status)
  status?: Status;

  @ApiPropertyOptional({ enum: BookFormat })
  @IsOptional()
  @IsEnum(BookFormat)
  format?: BookFormat;

  @ApiPropertyOptional({ maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;
}
