import { Test, TestingModule } from '@nestjs/testing';
import { BookFilesController } from './book-files.controller.js';
import { BookFilesService } from './book-files.service.js';

describe('BookFilesController', () => {
  let controller: BookFilesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookFilesController],
      providers: [BookFilesService],
    }).compile();

    controller = module.get<BookFilesController>(BookFilesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
