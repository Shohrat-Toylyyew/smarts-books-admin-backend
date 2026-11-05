import { Test, TestingModule } from '@nestjs/testing';
import { ProfileController } from './profile.controller.js';
import { ProfileService } from './profile.service.js';
import { JwtService } from '@nestjs/jwt';
import { Role } from '../generated/prisma/enums.js';

describe('ProfileController', () => {
  let controller: ProfileController;

  const profileServiceMock = {
    getProfile: async () => ({
      status: 'success',
      message: 'Successfully fetched profile',
      data: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        username: 'admin_user',
        fullName: 'Aman Amanow',
        role: Role.ADMIN,
        avatar: null
      }
    })
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProfileController],
      providers: [
        { provide: ProfileService, useValue: profileServiceMock },
        {
          provide: JwtService,
          useValue: {
            verifyAsync: async () => ({
              sub: '123e4567-e89b-12d3-a456-426614174000',
              username: 'admin_user',
              type: 'admin'
            })
          }
        }
      ]
    }).compile();

    controller = module.get<ProfileController>(ProfileController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should successfully call service to fetch the profile', async () => {
    const req = { user: { sub: '123e4567-e89b-12d3-a456-426614174000' } };
    const result = await controller.getProfile(req);

    expect(result).toBeDefined();
    expect(result.status).toEqual('success');
    expect(result.data.username).toEqual('admin_user');
  });
});
