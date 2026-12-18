import { Test, TestingModule } from '@nestjs/testing';
import { BooksController } from './books.controller.js';
import { BooksService } from './books.service.js';
import { JwtService } from '@nestjs/jwt';

describe('BooksController', () => {
  let controller: BooksController;

  const booksServiceMock = {
    create: async () => undefined,
    findAll: async () => undefined,
    findOne: async () => undefined,
    update: async () => undefined,
    remove: async () => undefined
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [
        { provide: BooksService, useValue: booksServiceMock },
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

    controller = module.get<BooksController>(BooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
