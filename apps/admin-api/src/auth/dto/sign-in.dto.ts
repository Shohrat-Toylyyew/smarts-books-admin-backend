import { ApiProperty } from '@nestjs/swagger';
import { MaxLength, MinLength, IsString } from 'class-validator';

export class SignInDto {
  @ApiProperty({
    type: String,
    minLength: 3,
    maxLength: 255
  })
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  username: string;

  @ApiProperty({
    type: String,
    minLength: 8,
    maxLength: 72,
    format: 'password'
  })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}
