import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { GenresController } from './genres.controller.js';
import { GenresService } from './genres.service.js';
import { JwtService } from '@nestjs/jwt';

describe('GenresController', () => {
  let controller: GenresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GenresController],
      providers: [
        GenresService,
        { provide: PrismaService, useValue: { genre: {} } },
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

    controller = module.get<GenresController>(GenresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
