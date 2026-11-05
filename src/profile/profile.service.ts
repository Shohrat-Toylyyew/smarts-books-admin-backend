import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  GetProfileResponse,
  ProfileData
} from './entities/get-profile.response.js';

const PROFILE_SELECT = {
  id: true,
  username: true,
  fullName: true,
  role: true,
  avatar: true
} as const;

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(adminId: string): Promise<GetProfileResponse> {
    const adminUser = await this.prisma.adminUser.findUnique({
      where: { id: adminId },
      select: PROFILE_SELECT
    });

    if (!adminUser) {
      throw new NotFoundException('Admin profile not found');
    }

    return new GetProfileResponse({
      status: 'success',
      message: 'Successfully fetched profile',
      data: new ProfileData(adminUser)
    });
  }
}
