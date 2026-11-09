import { ApiProperty } from '@nestjs/swagger';

export class DeleteFileResponse {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'File successfully deleted' })
  message: string;
}
