import { Injectable } from '@nestjs/common';
import { PrismaService } from '@app/database';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: { page?: number; limit?: number }) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [books, total] = await Promise.all([
      this.prisma.book.findMany({
        skip,
        take: limit,
        orderBy: { updatedAt: 'desc' }
      }),
      this.prisma.book.count()
    ]);

    return {
      data: books,
      meta: { page, limit, total }
    };
  }
}