import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';

export enum ImageCategory {
  COVER = 'cover',
  AUTHOR = 'author',
  USER = 'user',
  ADMIN = 'admin'
}

export class UploadImageDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'The image file to upload'
  })
  file: any;

  @ApiProperty({
    enum: ImageCategory,
    example: ImageCategory.COVER,
    description: 'Category subfolder for the image'
  })
  @IsEnum(ImageCategory)
  @IsNotEmpty()
  category: ImageCategory;
}
