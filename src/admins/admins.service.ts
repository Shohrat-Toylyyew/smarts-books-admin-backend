import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit
} from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';
import { hash } from 'bcryptjs';
import { Role } from '../generated/prisma/enums.js';
import { GetAdminsQueryDto } from './dto/get-admins-query.dto.js';
import {
  AdminsListData,
  GetAllAdminsResponse
} from './entities/get-all-admins.response.js';
import { Admin, AdminId } from './entities/admin.entity.js';
import { CreateAdminResponse } from './entities/create-admin.response.js';
import { GetAdminByIdResponse } from './entities/get-admin-by-id.response.js';
import { UpdateAdminResponse } from './entities/update-admin.response.js';
import { DeleteAdminResponse } from './entities/delete-admin.response.js';
import {
  isRecordNotFound,
  isUniqueConstraintViolation
} from '../common/prisma/prisma-error.util.js';

const SALT_ROUNDS = 10;

const ADMIN_SELECT = {
  id: true,
  username: true,
  fullName: true,
  role: true,
  avatar: true,
  status: true
} as const;

interface AdminRow {
  id: string;
  username: string;
  fullName: string;
  role: Role;
  status: boolean;
  avatar: string | null;
}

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

  async findAll(query: GetAdminsQueryDto) {
    const { page, limit, search, status } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { username: { contains: search, mode: 'insensitive' as const } },
        { fullName: { contains: search, mode: 'insensitive' as const } }
      ];
    }

    if (status !== undefined) {
      where.status = status;
    }

    const [adminUsers, totalCount] = await Promise.all([
      this.prisma.adminUser.findMany({
        where,
        select: ADMIN_SELECT,
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit
      }),
      this.prisma.adminUser.count({ where })
    ]);

    return new GetAllAdminsResponse({
      status: 'success',
      message: 'Successfully fetched all admins',
      data: new AdminsListData({
        admins: adminUsers.map((adminUser) => new Admin(adminUser)),
        totalCount
      })
    });
  }

  // Inside create method:
  async create(dto: CreateAdminDto): Promise<CreateAdminResponse> {
    const username = dto.username.trim();
    const fullName = dto.fullName.trim();
    const avatar = dto.avatar?.trim() ? dto.avatar.trim() : null;

    try {
      const adminUser = await this.prisma.adminUser.create({
        data: {
          username,
          fullName,
          password: await hash(dto.password, SALT_ROUNDS),
          role: dto.role,
          status: true,
          avatar
        },
        select: { id: true }
      });

      return new CreateAdminResponse({
        status: 'success',
        message: 'Successfully created admin',
        data: new AdminId({ id: adminUser.id })
      });
    } catch (error) {
      if (isUniqueConstraintViolation(error)) {
        throw new ConflictException('Username is already taken');
      }

      throw error;
    }
  }

  // Inside update method:
  async update(id: string, dto: UpdateAdminDto): Promise<UpdateAdminResponse> {
    const data: {
      username?: string;
      fullName?: string;
      password?: string;
      role?: Role;
      status?: boolean;
      avatar?: string | null;
    } = {};

    if (dto.username !== undefined) {
      data.username = dto.username.trim();
    }
    if (dto.fullName !== undefined) {
      data.fullName = dto.fullName.trim();
    }
    if (dto.password !== undefined) {
      data.password = await hash(dto.password, SALT_ROUNDS);
    }
    if (dto.role !== undefined) {
      data.role = dto.role;
    }
    if (dto.status !== undefined) {
      data.status = dto.status;
    }
    if (dto.avatar !== undefined) {
      data.avatar = dto.avatar?.trim() ? dto.avatar.trim() : null;
    }

    try {
      await this.prisma.adminUser.update({
        where: { id },
        data
      });

      return new UpdateAdminResponse({
        status: 'success',
        message: 'Successfully updated admin',
        data: new AdminId({ id })
      });
    } catch (error) {
      if (isUniqueConstraintViolation(error)) {
        throw new ConflictException('Username is already taken');
      }

      throw error;
    }
  }

  async findOne(id: string): Promise<GetAdminByIdResponse> {
    const adminUser = await this.findExisting(id);
    return new GetAdminByIdResponse({
      status: 'success',
      message: 'Successfully fetched admin',
      data: new Admin(adminUser)
    });
  }

  async remove(id: string): Promise<DeleteAdminResponse> {
    try {
      await this.prisma.adminUser.delete({
        where: { id }
      });

      return new DeleteAdminResponse({
        status: 'success',
        message: 'Successfully deleted admin user',
        data: new AdminId({ id })
      });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException('Admin not found');
      }
      throw error;
    }
  }

  private async findExisting(id: string): Promise<AdminRow> {
    const admin = await this.prisma.adminUser.findUnique({
      where: { id },
      select: ADMIN_SELECT
    });

    if (!admin) {
      throw new NotFoundException('Admin not found');
    }

    return admin as AdminRow;
  }
}
