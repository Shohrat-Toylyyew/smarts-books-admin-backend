import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { GetBooksQueryDto } from './dto/get-books-query.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { Book } from './entities/book.entity.js';
import {
  BooksListData,
  GetAllBooksResponse
} from './entities/get-all-books.response.js';
import { CreateBookResponse } from './entities/create-book.response.js';
import {
  DeletedBookId,
  DeleteBookResponse
} from './entities/delete-book.response.js';
import { GetBookByIdResponse } from './entities/get-book-by-id.response.js';
import { UpdateBookResponse } from './entities/update-book.response.js';
import {
  CreateMultipleBooksResponse,
  MultipleBooksData
} from './entities/create-multiple-books.response.js';
import { CreateMultipleBooksDto } from './dto/create-multiple-books.dto.js';

const BOOK_SELECT = {
  id: true,
  nameEn: true,
  nameRu: true,
  nameTr: true,
  nameTk: true,
  coverImage: true,
  aboutBookEn: true,
  aboutBookRu: true,
  aboutBookTr: true,
  aboutBookTk: true,
  publishYear: true,
  serieId: true,
  authorId: true,
  genres: {
    select: { id: true }
  },
  createdAt: true,
  updatedAt: true
} as const;

interface BookRow {
  id: string;
  nameEn: string;
  nameRu: string;
  nameTr: string;
  nameTk: string;
  coverImage: string | null;
  aboutBookEn: string | null;
  aboutBookRu: string | null;
  aboutBookTr: string | null;
  aboutBookTk: string | null;
  publishYear: number | null;
  serieId: string | null;
  authorId: string | null;
  genres: { id: number }[];
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  private mapBookEntity(book: BookRow): Book {
    return new Book({
      ...book,
      genreIds: book.genres.map((g) => g.id)
    });
  }

  async findAll(query: GetBooksQueryDto): Promise<GetAllBooksResponse> {
    const { page, limit, search } = query;
    const skip = (page - 1) * limit;
    const where = search
      ? {
          OR: [
            { nameEn: { contains: search, mode: 'insensitive' as const } },
            { nameRu: { contains: search, mode: 'insensitive' as const } },
            { nameTr: { contains: search, mode: 'insensitive' as const } },
            { nameTk: { contains: search, mode: 'insensitive' as const } }
          ]
        }
      : undefined;

    const [books, totalCount] = await Promise.all([
      this.prisma.book.findMany({
        where,
        select: BOOK_SELECT,
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit
      }),
      this.prisma.book.count({ where })
    ]);

    return new GetAllBooksResponse({
      status: 'success',
      message: 'Successfully fetched all books',
      data: new BooksListData({
        books: books.map((book) => this.mapBookEntity(book)),
        totalCount
      })
    });
  }

  async create(dto: CreateBookDto): Promise<CreateBookResponse> {
    try {
      const book = await this.prisma.book.create({
        data: {
          nameEn: dto.nameEn.trim(),
          nameRu: dto.nameRu.trim(),
          nameTr: dto.nameTr.trim(),
          nameTk: dto.nameTk.trim(),
          coverImage: this.normalizeOptionalText(dto.coverImage),
          aboutBookEn: this.normalizeOptionalText(dto.aboutBookEn),
          aboutBookRu: this.normalizeOptionalText(dto.aboutBookRu),
          aboutBookTr: this.normalizeOptionalText(dto.aboutBookTr),
          aboutBookTk: this.normalizeOptionalText(dto.aboutBookTk),
          publishYear: dto.publishYear ?? null,
          serieId: dto.serieId ?? null,
          authorId: dto.authorId ?? null,
          genres: dto.genreIds
            ? {
                connect: dto.genreIds.map((id) => ({ id }))
              }
            : undefined
        },
        select: BOOK_SELECT
      });

      return new CreateBookResponse({
        status: 'success',
        message: 'Successfully created book',
        data: this.mapBookEntity(book)
      });
    } catch (error) {
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'Book cannot be created because a book with the same name already exists'
        );
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Book cannot be created because the referenced serie, author or genres do not exist'
        );
      }
      throw error;
    }
  }

  async createMany(
    dto: CreateMultipleBooksDto
  ): Promise<CreateMultipleBooksResponse> {
    try {
      const createdBooks = await this.prisma.$transaction(
        dto.books.map((bookDto) =>
          this.prisma.book.create({
            data: {
              nameEn: bookDto.nameEn.trim(),
              nameRu: bookDto.nameRu.trim(),
              nameTr: bookDto.nameTr.trim(),
              nameTk: bookDto.nameTk.trim(),
              coverImage: this.normalizeOptionalText(bookDto.coverImage),
              aboutBookEn: this.normalizeOptionalText(bookDto.aboutBookEn),
              aboutBookRu: this.normalizeOptionalText(bookDto.aboutBookRu),
              aboutBookTr: this.normalizeOptionalText(bookDto.aboutBookTr),
              aboutBookTk: this.normalizeOptionalText(bookDto.aboutBookTk),
              publishYear: bookDto.publishYear ?? null,
              serieId: bookDto.serieId ?? null,
              authorId: bookDto.authorId ?? null,
              genres: bookDto.genreIds
                ? {
                    connect: bookDto.genreIds.map((id) => ({ id }))
                  }
                : undefined
            },
            select: BOOK_SELECT
          })
        )
      );

      return new CreateMultipleBooksResponse({
        status: 'success',
        message: 'Successfully created multiple books',
        data: new MultipleBooksData({
          books: createdBooks.map((book) => this.mapBookEntity(book)),
          totalCount: createdBooks.length
        })
      });
    } catch (error) {
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'One or more books cannot be created because a book with the same name already exists'
        );
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'One or more books cannot be created because the referenced serie, author or genres do not exist'
        );
      }
      throw error;
    }
  }

  async findOne(id: string): Promise<GetBookByIdResponse> {
    const book = await this.prisma.book.findUnique({
      where: { id },
      select: BOOK_SELECT
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return new GetBookByIdResponse({
      status: 'success',
      message: 'Successfully fetched book',
      data: this.mapBookEntity(book)
    });
  }

  async update(id: string, dto: UpdateBookDto): Promise<UpdateBookResponse> {
    await this.findExisting(id);

    const data: Record<string, unknown> = {};

    if (dto.nameEn !== undefined) data.nameEn = dto.nameEn.trim();
    if (dto.nameRu !== undefined) data.nameRu = dto.nameRu.trim();
    if (dto.nameTr !== undefined) data.nameTr = dto.nameTr.trim();
    if (dto.nameTk !== undefined) data.nameTk = dto.nameTk.trim();
    if (dto.coverImage !== undefined) {
      data.coverImage = this.normalizeOptionalText(dto.coverImage);
    }
    if (dto.aboutBookEn !== undefined) {
      data.aboutBookEn = this.normalizeOptionalText(dto.aboutBookEn);
    }
    if (dto.aboutBookRu !== undefined) {
      data.aboutBookRu = this.normalizeOptionalText(dto.aboutBookRu);
    }
    if (dto.aboutBookTr !== undefined) {
      data.aboutBookTr = this.normalizeOptionalText(dto.aboutBookTr);
    }
    if (dto.aboutBookTk !== undefined) {
      data.aboutBookTk = this.normalizeOptionalText(dto.aboutBookTk);
    }
    if (dto.publishYear !== undefined) data.publishYear = dto.publishYear;
    if (dto.serieId !== undefined) data.serieId = dto.serieId;
    if (dto.authorId !== undefined) data.authorId = dto.authorId;
    if (dto.genreIds !== undefined) {
      data.genres = {
        set: dto.genreIds ? dto.genreIds.map((id) => ({ id })) : []
      };
    }

    try {
      const updated = await this.prisma.book.update({
        where: { id },
        data,
        select: BOOK_SELECT
      });

      return new UpdateBookResponse({
        status: 'success',
        message: 'Successfully updated book',
        data: this.mapBookEntity(updated)
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Book not found');
      }
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'Book cannot be updated because a book with the same name already exists'
        );
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Book cannot be updated because the referenced serie, author or genres do not exist'
        );
      }
      throw error;
    }
  }

  async remove(id: string): Promise<DeleteBookResponse> {
    try {
      const deleted = await this.prisma.book.delete({
        where: { id },
        select: { id: true }
      });

      return new DeleteBookResponse({
        status: 'success',
        message: 'Successfully deleted book',
        data: new DeletedBookId({ id: deleted.id })
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Book not found');
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Cannot delete book while related records reference it'
        );
      }
      throw error;
    }
  }

  private async findExisting(id: string): Promise<BookRow> {
    const book = await this.prisma.book.findUnique({
      where: { id },
      select: BOOK_SELECT
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return book;
  }

  private normalizeOptionalText(
    value: string | null | undefined
  ): string | null {
    if (value == null) return null;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  private isRecordNotFound(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: unknown }).code === 'P2025'
    );
  }

  private isUniqueConstraintViolation(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: unknown }).code === 'P2002'
    );
  }

  private isForeignKeyConstraintViolation(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: unknown }).code === 'P2003'
    );
  }
}
