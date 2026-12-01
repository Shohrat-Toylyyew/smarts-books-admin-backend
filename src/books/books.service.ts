import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { GetBooksQueryDto } from './dto/get-books-query.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { CreateMultipleBooksDto } from './dto/create-multiple-books.dto.js';
import { Book, BookId } from './entities/book.entity.js';
import { BookListItem } from './entities/book-list-item.entity.js';
import {
  BooksListData,
  GetAllBooksResponse
} from './entities/get-all-books.response.js';
import { CreateBookResponse } from './entities/create-book.response.js';
import { DeleteBookResponse } from './entities/delete-book.response.js';
import { GetBookByIdResponse } from './entities/get-book-by-id.response.js';
import { UpdateBookResponse } from './entities/update-book.response.js';
import {
  CreatedBooksIdsData,
  CreateMultipleBooksResponse
} from './entities/create-multiple-books.response.js';
import { omitKeys } from '../common/utils/object.util.js';
import {
  isForeignKeyConstraintViolation,
  isRecordNotFound,
  isUniqueConstraintViolation
} from '../common/prisma/prisma-error.util.js';
import {
  normalizeOptionalText,
  normalizeOptionalUuid
} from '../common/utils/string.util.js';

const BOOK_SELECT = {
  id: true,
  nameEn: true,
  nameRu: true,
  nameTk: true,
  coverImage: true,
  aboutBookEn: true,
  aboutBookRu: true,
  aboutBookTk: true,
  publishYear: true,
  serieId: true,
  authorId: true,
  genres: { select: { id: true } },
  createdAt: true,
  updatedAt: true
} as const;

const BOOK_LIST_SELECT = omitKeys(BOOK_SELECT, [
  'aboutBookEn',
  'aboutBookRu',
  'aboutBookTk'
]);

interface BaseBookRow {
  id: string;
  nameEn: string;
  nameRu: string;
  nameTk: string;
  coverImage: string | null;
  publishYear: number | null;
  serieId: string | null;
  authorId: string | null;
  genres: { id: number }[];
  createdAt: Date;
  updatedAt: Date;
}

interface BookRow extends BaseBookRow {
  aboutBookEn: string | null;
  aboutBookRu: string | null;
  aboutBookTk: string | null;
}

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: GetBooksQueryDto): Promise<GetAllBooksResponse> {
    const { page, limit, search } = query;
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: ['En', 'Ru', 'Tk'].map((lang) => ({
            [`name${lang}`]: { contains: search, mode: 'insensitive' as const }
          }))
        }
      : undefined;

    const [books, totalCount] = await Promise.all([
      this.prisma.book.findMany({
        where,
        select: BOOK_LIST_SELECT,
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
        books: books.map((book) => this.mapToListItemEntity(book)),
        totalCount
      })
    });
  }

  async create(dto: CreateBookDto): Promise<CreateBookResponse> {
    try {
      const book = await this.prisma.book.create({
        data: this.formatBookPayload(dto),
        select: { id: true }
      });

      return new CreateBookResponse({
        status: 'success',
        message: 'Successfully created book',
        data: new BookId({ id: book.id })
      });
    } catch (error) {
      this.handleDatabaseError(error, 'book');
    }
  }

  async createMany(
    dto: CreateMultipleBooksDto
  ): Promise<CreateMultipleBooksResponse> {
    try {
      const createdBooks = await this.prisma.$transaction(
        dto.books.map((bookDto) =>
          this.prisma.book.create({
            data: this.formatBookPayload(bookDto),
            select: { id: true }
          })
        )
      );

      return new CreateMultipleBooksResponse({
        status: 'success',
        message: 'Successfully created multiple books',
        data: new CreatedBooksIdsData({
          books: createdBooks.map((book) => new BookId({ id: book.id })),
          totalCount: createdBooks.length
        })
      });
    } catch (error) {
      this.handleDatabaseError(error, 'One or more books');
    }
  }

  async findOne(id: string): Promise<GetBookByIdResponse> {
    const book = await this.findExisting(id);
    return new GetBookByIdResponse({
      status: 'success',
      message: 'Successfully fetched book',
      data: this.mapToEntity(book)
    });
  }

  async update(id: string, dto: UpdateBookDto): Promise<UpdateBookResponse> {
    const data: Record<string, unknown> = {};

    if (dto.nameEn !== undefined) data.nameEn = dto.nameEn.trim();
    if (dto.nameRu !== undefined) data.nameRu = dto.nameRu.trim();
    if (dto.nameTk !== undefined) data.nameTk = dto.nameTk.trim();
    if (dto.coverImage !== undefined) {
      data.coverImage = normalizeOptionalText(dto.coverImage);
    }

    if (dto.aboutBookEn !== undefined)
      data.aboutBookEn = normalizeOptionalText(dto.aboutBookEn);
    if (dto.aboutBookRu !== undefined)
      data.aboutBookRu = normalizeOptionalText(dto.aboutBookRu);
    if (dto.aboutBookTk !== undefined)
      data.aboutBookTk = normalizeOptionalText(dto.aboutBookTk);

    if (dto.publishYear !== undefined) data.publishYear = dto.publishYear;
    if (dto.serieId !== undefined)
      data.serieId = normalizeOptionalUuid(dto.serieId);
    if (dto.authorId !== undefined)
      data.authorId = normalizeOptionalUuid(dto.authorId);
    if (dto.genres !== undefined) {
      data.genres = {
        set: dto.genres ? dto.genres.map((genreId) => ({ id: genreId })) : []
      };
    }

    try {
      await this.prisma.book.update({
        where: { id },
        data
      });

      return new UpdateBookResponse({
        status: 'success',
        message: 'Successfully updated book',
        data: new BookId({ id })
      });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException('Book not found');
      }
      this.handleDatabaseError(error, 'Book');
    }
  }

  async remove(id: string): Promise<DeleteBookResponse> {
    try {
      await this.prisma.book.delete({
        where: { id }
      });

      return new DeleteBookResponse({
        status: 'success',
        message: 'Successfully deleted book',
        data: new BookId({ id })
      });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException('Book not found');
      }
      if (isForeignKeyConstraintViolation(error)) {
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

  private formatBookPayload(dto: CreateBookDto) {
    return {
      nameEn: dto.nameEn.trim(),
      nameRu: dto.nameRu.trim(),
      nameTk: dto.nameTk.trim(),
      coverImage: normalizeOptionalText(dto.coverImage),
      aboutBookEn: normalizeOptionalText(dto.aboutBookEn),
      aboutBookRu: normalizeOptionalText(dto.aboutBookRu),
      aboutBookTk: normalizeOptionalText(dto.aboutBookTk),
      publishYear: dto.publishYear ?? null,
      serieId: normalizeOptionalUuid(dto.serieId),
      authorId: normalizeOptionalUuid(dto.authorId),
      genres: dto.genres
        ? { connect: dto.genres.map((genreId) => ({ id: genreId })) }
        : undefined
    };
  }

  private mapToEntity(book: BookRow): Book {
    return new Book({
      ...book,
      genres: book.genres.length > 0 ? book.genres.map((g) => g.id) : null
    });
  }

  private mapToListItemEntity(book: BaseBookRow): BookListItem {
    return new BookListItem({
      ...book,
      genres: book.genres.length > 0 ? book.genres.map((g) => g.id) : null
    });
  }

  private handleDatabaseError(error: unknown, entityLabel: string): never {
    if (isUniqueConstraintViolation(error)) {
      throw new ConflictException(
        `${entityLabel} cannot be created because a book with the same name already exists`
      );
    }
    if (isForeignKeyConstraintViolation(error)) {
      throw new ConflictException(
        `${entityLabel} cannot be created because the referenced serie, author or genres do not exist`
      );
    }
    throw error;
  }
}
