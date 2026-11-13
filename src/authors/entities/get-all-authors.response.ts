import { ApiProperty } from '@nestjs/swagger';
import { AuthorListItem } from './author-list-item.entity.js';

export class AuthorsListData {
  @ApiProperty({ type: [AuthorListItem] })
  authors: AuthorListItem[];

  @ApiProperty({ example: 42, type: 'integer' })
  totalCount: number;

  constructor(partial: Partial<AuthorsListData>) {
    Object.assign(this, partial);
  }
}

export class GetAllAuthorsResponse {
  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'Successfully fetched all authors' })
  message: string;

  @ApiProperty({ type: AuthorsListData })
  data: AuthorsListData;

  constructor(partial: Partial<GetAllAuthorsResponse>) {
    Object.assign(this, partial);
  }
}
