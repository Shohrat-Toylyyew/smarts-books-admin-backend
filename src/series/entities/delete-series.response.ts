import { ApiProperty } from '@nestjs/swagger';

export class DeletedSeriesId {
  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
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
