import { ApiProperty } from '@nestjs/swagger';

export class UpdatedAuthorId {
  @ApiProperty({
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<UpdatedAuthorId>) {
    Object.assign(this, partial);
  }
}

export class UpdateAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated author' })
  message: string;

  @ApiProperty({ type: UpdatedAuthorId })
  data: UpdatedAuthorId;

  constructor(partial: Partial<UpdateAuthorResponse>) {
    Object.assign(this, partial);
  }
}
