import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import {
  ApiBadRequestResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SignInDto } from './dto/sign-in.dto.js';
import { Auth } from './entities/auth.entity.js';

@ApiTags('Admin - Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Sign in to the admin panel (returns a JWT valid for 1 day)'
  })
  @ApiOkResponse({
    type: Auth,
    description: 'Credentials are valid'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiUnauthorizedResponse({ description: 'Invalid username or password' })
  @ApiForbiddenResponse({ description: 'Admin user is blocked' })
  signIn(@Body() dto: SignInDto): Promise<Auth> {
    return this.authService.signIn(dto);
  }
}
