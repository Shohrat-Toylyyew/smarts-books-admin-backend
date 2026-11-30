import { Test, TestingModule } from '@nestjs/testing';
import { AdminsController } from './admins.controller.js';
import { AdminsService } from './admins.service.js';
import { JwtService } from '@nestjs/jwt';

describe('AdminsController', () => {
  let controller: AdminsController;

  const adminsServiceMock = {
    findAll: async () => undefined,
    create: async () => undefined,
    findOne: async () => undefined,
    update: async () => undefined,
    remove: async () => undefined
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdminsController],
      providers: [
        { provide: AdminsService, useValue: adminsServiceMock },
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

    controller = module.get<AdminsController>(AdminsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
