import { Test, TestingModule } from '@nestjs/testing';
import { BookFilesController } from './book-files.controller.js';
import { BookFilesService } from './book-files.service.js';
import { JwtService } from '@nestjs/jwt';

describe('BookFilesController', () => {
  let controller: BookFilesController;

  const bookFilesServiceMock = {
    create: async () => undefined,
    findAll: async () => undefined,
    findOne: async () => undefined,
    update: async () => undefined,
    remove: async () => undefined
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookFilesController],
      providers: [
        { provide: BookFilesService, useValue: bookFilesServiceMock },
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

    controller = module.get<BookFilesController>(BookFilesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
