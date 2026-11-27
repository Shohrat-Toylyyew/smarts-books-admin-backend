import { ApiProperty } from '@nestjs/swagger';

export class CreatedAuthorId {
  @ApiProperty({
    type: String,
    format: 'uuid'
  })
  id: string;

  constructor(partial: Partial<CreatedAuthorId>) {
    Object.assign(this, partial);
  }
}

export class CreateAuthorResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created author' })
  message: string;

  @ApiProperty({ type: CreatedAuthorId })
  data: CreatedAuthorId;

  constructor(partial: Partial<CreateAuthorResponse>) {
    Object.assign(this, partial);
  }
}
