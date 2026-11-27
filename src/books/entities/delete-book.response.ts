import { ApiProperty } from '@nestjs/swagger';

export class DeletedBookId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<DeletedBookId>) {
    Object.assign(this, partial);
  }
}

export class DeleteBookResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted book' })
  message: string;

  @ApiProperty({ type: DeletedBookId })
  data: DeletedBookId;

  constructor(partial: Partial<DeleteBookResponse>) {
    Object.assign(this, partial);
  }
}
