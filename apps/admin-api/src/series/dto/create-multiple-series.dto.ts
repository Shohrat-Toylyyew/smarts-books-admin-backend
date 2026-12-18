import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { CreateSeriesDto } from './create-series.dto.js';

export class CreateMultipleSeriesDto {
  @ApiProperty({
    type: [CreateSeriesDto],
    description: 'Array of series to create'
  })
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => CreateSeriesDto)
  series: CreateSeriesDto[];
}
