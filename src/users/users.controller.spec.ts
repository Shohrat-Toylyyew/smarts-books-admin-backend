import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { JwtService } from '@nestjs/jwt';

describe('UsersController', () => {
  let controller: UsersController;

  const usersServiceMock = {
    findAll: async () => undefined,
    findOne: async () => undefined,
    updateStatus: async () => undefined
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        { provide: UsersService, useValue: usersServiceMock },
        {
          provide: JwtService,
          useValue: {
            verifyAsync: async () => ({
              sub: '1',
              username: 'admin',
              type: 'admin'
            })
          }
        }
      ]
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
