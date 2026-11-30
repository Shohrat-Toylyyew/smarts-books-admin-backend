import { ApiProperty } from '@nestjs/swagger';
import { BookFormat } from '../../generated/prisma/enums.js';

export class UploadDocumentResponse {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'documents/pdf/1793035918824-xyz.pdf' })
  filePath: string;

  @ApiProperty({
    example: 1048576,
    type: Number,
    description: 'File size in bytes'
  })
  fileSizeByte: number;

  @ApiProperty({
    enum: BookFormat,
    example: BookFormat.PDF,
    description: 'Detected book format'
  })
  format: BookFormat;
}
