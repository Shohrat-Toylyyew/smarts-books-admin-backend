import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DeleteFileDto {
  @ApiProperty({
    example: 'documents/pdf/1793035918824-xyz.pdf',
    type: String,
    description:
      'Relative path of the file stored in uploads (e.g. documents/pdf/... or images/cover/...)'
  })
  @IsString()
  @IsNotEmpty()
  filePath: string;
}
