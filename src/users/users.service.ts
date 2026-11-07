import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { GetUsersQueryDto } from './dto/get-users-query.dto.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
import { User } from './entities/user.entity.js';
import { GetAllUsersResponse } from './entities/get-all-users.response.js';
import { GetUserByIdResponse } from './entities/get-user-by-id.response.js';
import { UpdateUserStatusResponse } from './entities/update-user-status.response.js';

const USER_SELECT = {
  id: true,
  username: true,
  fullName: true,
  email: true,
  avatar: true,
  status: true,
  createdAt: true,
  updatedAt: true
} as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: GetUsersQueryDto): Promise<GetAllUsersResponse> {
    const { page, limit, search, status } = query;
    const pageNumber = page ?? 1;
    const limitNumber = limit ?? 10;
    const skip = (pageNumber - 1) * limitNumber;
    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: 'insensitive' } },
        { username: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }

    if (status !== undefined) {
      where.status = status;
    }

    const [users, totalCount] = await Promise.all([
      this.prisma.user.findMany({
        where,
        select: USER_SELECT,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNumber
      }),
      this.prisma.user.count({ where })
    ]);

    return new GetAllUsersResponse({
      status: 'success',
      message: 'Successfully fetched all users',
      data: {
        users: users.map((u) => new User(u)),
        totalCount
      }
    });
  }

  async findOne(id: string): Promise<GetUserByIdResponse> {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id },
        select: USER_SELECT
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      return new GetUserByIdResponse({
        status: 'success',
        message: 'Successfully fetched user',
        data: new User(user)
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('User not found');
      }
      throw error;
    }
  }

  async updateStatus(
    id: string,
    dto: UpdateUserStatusDto
  ): Promise<UpdateUserStatusResponse> {
    try {
      const updated = await this.prisma.user.update({
        where: { id },
        data: { status: dto.status },
        select: USER_SELECT
      });

      return new UpdateUserStatusResponse({
        status: 'success',
        message: 'Successfully updated user status',
        data: new User(updated)
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('User not found');
      }
      throw error;
    }
  }

  private isRecordNotFound(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: unknown }).code === 'P2025'
    );
  }
}
