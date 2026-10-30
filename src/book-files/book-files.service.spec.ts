import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { BookFilesService } from './book-files.service.js';

describe('BookFilesService', () => {
  let service: BookFilesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookFilesService,
        { provide: PrismaService, useValue: { bookFile: {} } }
      ]
    }).compile();

    service = module.get<BookFilesService>(BookFilesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
