import { ApiProperty } from '@nestjs/swagger';

export class UpdatedSerieId {
  @ApiProperty({
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<UpdatedSerieId>) {
    Object.assign(this, partial);
  }
}

export class UpdateSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated series' })
  message: string;

  @ApiProperty({ type: UpdatedSerieId })
  data: UpdatedSerieId;

  constructor(partial: Partial<UpdateSeriesResponse>) {
    Object.assign(this, partial);
  }
}
