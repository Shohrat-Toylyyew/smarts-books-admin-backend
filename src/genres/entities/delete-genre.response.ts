import { ApiProperty } from '@nestjs/swagger';

export class DeletedGenreId {
  @ApiProperty({ example: 1, type: 'integer' })
  id: number;

  constructor(partial: Partial<DeletedGenreId>) {
    Object.assign(this, partial);
  }
}

export class DeleteGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully deleted genre' })
  message: string;

  @ApiProperty({ type: DeletedGenreId })
  data: DeletedGenreId;

  constructor(partial: Partial<DeleteGenreResponse>) {
    Object.assign(this, partial);
  }
}
