import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service.js';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiNotFoundResponse
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js';
import { GetProfileResponse } from './entities/get-profile.response.js';

@ApiTags('Profile')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  @ApiOperation({ summary: 'Get currently authenticated admin profile' })
  @ApiOkResponse({
    type: GetProfileResponse,
    description: 'Successfully fetched current profile'
  })
  @ApiNotFoundResponse({ description: 'Admin profile not found' })
  getProfile(@Req() req: any): Promise<GetProfileResponse> {
    const adminId = req.user?.sub || req.user?.id;
    return this.profileService.getProfile(adminId);
  }
}
