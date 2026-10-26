import { ApiProperty } from '@nestjs/swagger';

export class UploadDocumentDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'The document file (EPUB, PDF, MOBI, AZW3, FB2, DJVU)'
  })
  file: any;
}
