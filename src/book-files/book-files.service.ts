import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { FileStatus } from '../generated/prisma/enums.js';
import { CreateBookFileDto } from './dto/create-book-file.dto.js';
import { UpdateBookFileDto } from './dto/update-book-file.dto.js';
import { GetBookFilesQueryDto } from './dto/get-book-files-query.dto.js';

const BOOK_FILE_SELECT = {
  id: true,
  fileUrl: true,
  fileSizeByte: true,
  format: true,
  language: true,
  status: true,
  downloadCount: true,
  bookId: true,
  uploaderId: true,
  createdAt: true,
  updatedAt: true
} as const;

function serializeFile<T extends { fileSizeByte: bigint }>(file: T) {
  return { ...file, fileSizeByte: Number(file.fileSizeByte) };
}

@Injectable()
export class BookFilesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBookFileDto) {
    const file = await this.prisma.bookFile.create({
      data: {
        ...dto,
        fileSizeByte: BigInt(dto.fileSizeByte),
        status: FileStatus.ACCEPTED
      },
      select: BOOK_FILE_SELECT
    });
    return {
      status: 'success',
      message: 'Book file created and accepted',
      data: serializeFile(file)
    };
  }

  async findAll(query: GetBookFilesQueryDto) {
    const { page, limit, search, bookId, status, format } = query;
    const where = {
      ...(bookId ? { bookId } : {}),
      ...(status ? { status } : {}),
      ...(format ? { format } : {}),
      ...(search
        ? { fileUrl: { contains: search, mode: 'insensitive' as const } }
        : {})
    };
    const [rows, totalCount] = await Promise.all([
      this.prisma.bookFile.findMany({
        where,
        select: BOOK_FILE_SELECT,
        orderBy: { updatedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit
      }),
      this.prisma.bookFile.count({ where })
    ]);
    return {
      status: 'success',
      message: 'Successfully fetched book files',
      data: {
        bookFiles: rows.map(serializeFile),
        totalCount,
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit)
      }
    };
  }

  async findOne(id: string) {
    const file = await this.prisma.bookFile.findUnique({
      where: { id },
      select: BOOK_FILE_SELECT
    });
    if (!file)
      throw new NotFoundException(`Book file with id ${id} was not found`);
    return {
      status: 'success',
      message: 'Successfully fetched book file',
      data: serializeFile(file)
    };
  }

  async update(id: string, dto: UpdateBookFileDto) {
    const { fileSizeByte, ...rest } = dto;
    try {
      const file = await this.prisma.bookFile.update({
        where: { id },
        data: {
          ...rest,
          ...(fileSizeByte === undefined
            ? {}
            : { fileSizeByte: BigInt(fileSizeByte) })
        },
        select: BOOK_FILE_SELECT
      });
      return {
        status: 'success',
        message: 'Successfully updated book file',
        data: serializeFile(file)
      };
    } catch (error) {
      if (isPrismaNotFound(error))
        throw new NotFoundException(`Book file with id ${id} was not found`);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const deleted = await this.prisma.bookFile.delete({
        where: { id },
        select: { id: true }
      });
      return {
        status: 'success',
        message: 'Successfully deleted book file',
        data: deleted
      };
    } catch (error) {
      if (isPrismaNotFound(error))
        throw new NotFoundException(`Book file with id ${id} was not found`);
      throw error;
    }
  }
}

function isPrismaNotFound(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === 'P2025'
  );
}
