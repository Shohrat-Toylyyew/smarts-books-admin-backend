import { Test, TestingModule } from '@nestjs/testing';
import { SeriesController } from './series.controller.js';
import { SeriesService } from './series.service.js';
import { JwtService } from '@nestjs/jwt';

describe('SeriesController', () => {
  let controller: SeriesController;

  const seriesServiceMock = {
    create: async () => undefined,
    findAll: async () => undefined,
    findOne: async () => undefined,
    update: async () => undefined,
    remove: async () => undefined
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SeriesController],
      providers: [
        { provide: SeriesService, useValue: seriesServiceMock },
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

    controller = module.get<SeriesController>(SeriesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
