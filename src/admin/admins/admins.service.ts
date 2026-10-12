import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';
import { hash } from 'bcryptjs';
import { Role } from '../../generated/prisma/enums.js';

const SALT_ROUNDS = 10;

const ADMIN_SELECT = {
  id: true,
  username: true,
  fullName: true,
  role: true,
  status: true
} as const;

@Injectable()
export class AdminsService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService
  ) {}

  async onModuleInit(): Promise<void> {
    await this.ensureSuperAdmin();
  }

  private async ensureSuperAdmin(): Promise<void> {
    const username = this.configService.get<string>('SUPERADMIN_USERNAME');
    const fullName = this.configService.get<string>('SUPERADMIN_FULL_NAME');
    const password = this.configService.get<string>('SUPERADMIN_PASSWORD');
    const role = this.configService.get<Role>('SUPERADMIN_ROLE');

    if (!username || !fullName || !password || !role) {
      Logger.warn(
        'SUPERADMIN_USERNAME, SUPERADMIN_FULL_NAME, SUPERADMIN_PASSWORD and SUPERADMIN_ROLE must be set to ensure the superadmin exists',
        'AdminsService'
      );
      return;
    }

    const existing = await this.prisma.adminUser.findUnique({
      where: { username },
      select: { id: true }
    });

    if (existing) {
      return;
    }

    await this.prisma.adminUser.create({
      data: {
        username,
        fullName,
        password: await hash(password, SALT_ROUNDS),
        role
      },
      select: ADMIN_SELECT
    });

    Logger.log(`Superadmin "${username}" created`, 'AdminsService');
  }

  create(createAdminDto: CreateAdminDto) {
    return 'This action adds a new admin';
  }

  findAll() {
    return `This action returns all admins`;
  }

  findOne(id: number) {
    return `This action returns a #${id} admin`;
  }

  update(id: number, updateAdminDto: UpdateAdminDto) {
    return `This action updates a #${id} admin`;
  }

  remove(id: number) {
    return `This action removes a #${id} admin`;
  }
}
