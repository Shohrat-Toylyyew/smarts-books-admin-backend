import { ApiProperty } from '@nestjs/swagger';

export class UploadImageResponse {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'images/cover/1793047320795-xyz.webp' })
  filePath: string;
}
