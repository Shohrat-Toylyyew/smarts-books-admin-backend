import { Test, TestingModule } from '@nestjs/testing';
import { BookFilesService } from './book-files.service.js';

describe('BookFilesService', () => {
  let service: BookFilesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BookFilesService],
    }).compile();

    service = module.get<BookFilesService>(BookFilesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
