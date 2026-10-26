import { Test, TestingModule } from '@nestjs/testing';
import { AuthorsController } from './authors.controller.js';
import { AuthorsService } from './authors.service.js';

describe('AuthorsController', () => {
  let controller: AuthorsController;

  const authorsServiceMock = {
    create: async () => undefined,
    findAll: async () => undefined,
    findOne: async () => undefined,
    update: async () => undefined,
    remove: async () => undefined
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthorsController],
      providers: [{ provide: AuthorsService, useValue: authorsServiceMock }]
    }).compile();

    controller = module.get<AuthorsController>(AuthorsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
