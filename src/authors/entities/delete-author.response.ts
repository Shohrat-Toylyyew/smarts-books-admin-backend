import { ApiProperty } from '@nestjs/swagger';

export class DeletedAuthorId {
  @ApiProperty({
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
