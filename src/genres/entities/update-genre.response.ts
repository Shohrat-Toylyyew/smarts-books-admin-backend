import { ApiProperty } from '@nestjs/swagger';

export class UpdatedGenreId {
  @ApiProperty({ type: 'integer' })
  id: number;

  constructor(partial: Partial<UpdatedGenreId>) {
    Object.assign(this, partial);
  }
}
export class UpdateGenreResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully updated genre' })
  message: string;

  @ApiProperty({ type: UpdatedGenreId })
  data: UpdatedGenreId;

  constructor(partial: Partial<UpdateGenreResponse>) {
    Object.assign(this, partial);
  }
}
