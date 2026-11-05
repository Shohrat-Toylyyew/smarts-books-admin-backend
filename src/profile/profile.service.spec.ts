import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProfileService } from './profile.service.js';
import { NotFoundException } from '@nestjs/common';
import { Role } from '../generated/prisma/enums.js';

describe('ProfileService', () => {
  let service: ProfileService;
  let prismaService: PrismaService;

  const mockAdminUser = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    username: 'admin_user',
    fullName: 'Aman Amanow',
    role: Role.ADMIN,
    avatar: null
  };

  const prismaServiceMock = {
    adminUser: {
      findUnique: async () => mockAdminUser
    }
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProfileService,
        { provide: PrismaService, useValue: prismaServiceMock }
      ]
    }).compile();

    service = module.get<ProfileService>(ProfileService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return the admin profile when found', async () => {
    const result = await service.getProfile(mockAdminUser.id);

    expect(result).toBeDefined();
    expect(result.status).toEqual('success');
    expect(result.data.id).toEqual(mockAdminUser.id);
  });

  it('should throw NotFoundException if admin profile is missing', async () => {
    vi.spyOn(prismaService.adminUser, 'findUnique').mockResolvedValue(
      null as any
    );

    await expect(service.getProfile('non-existent-id')).rejects.toThrow(
      NotFoundException
    );
  });
});
