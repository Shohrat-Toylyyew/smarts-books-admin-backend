import { ApiProperty } from '@nestjs/swagger';

export class CreatedSerieId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<CreatedSerieId>) {
    Object.assign(this, partial);
  }
}
export class CreateSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created series' })
  message: string;

  @ApiProperty({ type: CreatedSerieId })
  data: CreatedSerieId;

  constructor(partial: Partial<CreateSeriesResponse>) {
    Object.assign(this, partial);
  }
}
