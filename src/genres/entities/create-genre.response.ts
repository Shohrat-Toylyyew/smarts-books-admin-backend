import { ApiProperty } from '@nestjs/swagger';

export class CreatedGenreId {
  @ApiProperty({
    type: 'integer'
  })
  id: number;

  constructor(partial: Partial<CreatedGenreId>) {
    Object.assign(this, partial);
  }
}

export class CreateGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully created genre' })
  message: string;

  @ApiProperty({ type: CreatedGenreId })
  data: CreatedGenreId;

  constructor(partial: Partial<CreateGenreResponse>) {
    Object.assign(this, partial);
  }
}
