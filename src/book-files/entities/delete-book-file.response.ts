import { ApiProperty } from '@nestjs/swagger';

export class DeletedBookFileId {
  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<DeletedBookFileId>) {
    Object.assign(this, partial);
  }
}

export class DeleteBookFileResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted book' })
  message: string;

  @ApiProperty({ type: DeletedBookFileId })
  data: DeletedBookFileId;

  constructor(partial: Partial<DeleteBookFileResponse>) {
    Object.assign(this, partial);
  }
}
