import { ApiProperty } from '@nestjs/swagger';

export class DeletedAuthorId {
  @ApiProperty({
    example: '57d75e5f-9af0-4f11-93cc-afe89177260e',
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<DeletedAuthorId>) {
    Object.assign(this, partial);
  }
}

export class DeleteAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted author' })
  message: string;

  @ApiProperty({ type: DeletedAuthorId })
  data: DeletedAuthorId;

  constructor(partial: Partial<DeleteAuthorResponse>) {
    Object.assign(this, partial);
  }
}
