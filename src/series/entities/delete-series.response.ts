import { ApiProperty } from '@nestjs/swagger';

export class DeletedSeriesId {
  @ApiProperty({
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<DeletedSeriesId>) {
    Object.assign(this, partial);
  }
}

export class DeleteSeriesResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted series' })
  message: string;

  @ApiProperty({ type: DeletedSeriesId })
  data: DeletedSeriesId;

  constructor(partial: Partial<DeleteSeriesResponse>) {
    Object.assign(this, partial);
  }
}
