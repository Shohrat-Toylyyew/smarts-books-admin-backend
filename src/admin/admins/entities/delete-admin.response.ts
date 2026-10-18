import { ApiProperty } from '@nestjs/swagger';

export class DeletedAdminId {
  @ApiProperty({ example: 'uuid', type: 'string', format: 'uuid' })
  id: string;

  constructor(partial: Partial<DeletedAdminId>) {
    Object.assign(this, partial);
  }
}

export class DeleteAdminResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted admin' })
  message: string;

  @ApiProperty({ type: DeletedAdminId })
  data: DeletedAdminId;

  constructor(partial: Partial<DeleteAdminResponse>) {
    Object.assign(this, partial);
  }
}
