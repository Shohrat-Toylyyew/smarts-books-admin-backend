import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookFileDto } from './dto/create-book-file.dto.js';
import { CreateMultipleBookFilesDto } from './dto/create-multiple-book-files.dto.js';
import { GetBookFilesQueryDto } from './dto/get-book-files-query.dto.js';
import { UpdateBookFileDto } from './dto/update-book-file.dto.js';
import { BookFile } from './entities/book-file.entity.js';
import {
  BookFilesListData,
  GetAllBookFilesResponse
} from './entities/get-all-book-files.response.js';
import { CreateBookFileResponse } from './entities/create-book-file.response.js';
import {
  CreateMultipleBookFilesResponse,
  MultipleBookFilesData
} from './entities/create-multiple-book-files.response.js';
import {
  DeletedBookFileId,
  DeleteBookFileResponse
} from './entities/delete-book-file.response.js';
import { GetBookFileByIdResponse } from './entities/get-book-file-by-id.response.js';
import { UpdateBookFileResponse } from './entities/update-book-file.response.js';
import { FileStatus } from '../generated/prisma/enums.js';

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

interface BookFileRow {
  id: string;
  fileUrl: string;
  fileSizeByte: bigint;
  format: any;
  language: any;
  status: any;
  downloadCount: number;
  bookId: string | null;
  uploaderId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class BookFilesService {
  constructor(private readonly prisma: PrismaService) {}

  private mapBookFileEntity(file: BookFileRow): BookFile {
    return new BookFile({
      ...file,
      fileSizeByte: Number(file.fileSizeByte),
      bookId: file.bookId ?? null,
      uploaderId: file.uploaderId ?? null
    });
  }

  async findAll(query: GetBookFilesQueryDto): Promise<GetAllBookFilesResponse> {
    const { page, limit, search, bookId, status, format } = query;
    const skip = (page - 1) * limit;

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
        skip,
        take: limit
      }),
      this.prisma.bookFile.count({ where })
    ]);

    return new GetAllBookFilesResponse({
      status: 'success',
      message: 'Successfully fetched all book files',
      data: new BookFilesListData({
        bookFiles: rows.map((file) => this.mapBookFileEntity(file)),
        totalCount
      })
    });
  }

  async create(dto: CreateBookFileDto): Promise<CreateBookFileResponse> {
    try {
      const file = await this.prisma.bookFile.create({
        data: {
          fileUrl: dto.fileUrl.trim(),
          fileSizeByte: BigInt(dto.fileSizeByte),
          format: dto.format,
          language: dto.language ?? null,
          status: FileStatus.ACCEPTED,
          bookId: dto.bookId ?? null,
          uploaderId: dto.uploaderId ?? null
        },
        select: BOOK_FILE_SELECT
      });

      return new CreateBookFileResponse({
        status: 'success',
        message: 'Book file created and accepted',
        data: this.mapBookFileEntity(file)
      });
    } catch (error) {
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Book file cannot be created because the referenced book or uploader does not exist'
        );
      }
      throw error;
    }
  }

  async createMany(
    dto: CreateMultipleBookFilesDto
  ): Promise<CreateMultipleBookFilesResponse> {
    try {
      const createdFiles = await this.prisma.$transaction(
        dto.books.map((fileDto) =>
          this.prisma.bookFile.create({
            data: {
              fileUrl: fileDto.fileUrl.trim(),
              fileSizeByte: BigInt(fileDto.fileSizeByte),
              format: fileDto.format,
              language: fileDto.language ?? null,
              status: FileStatus.ACCEPTED,
              bookId: fileDto.bookId ?? null,
              uploaderId: fileDto.uploaderId ?? null
            },
            select: BOOK_FILE_SELECT
          })
        )
      );

      return new CreateMultipleBookFilesResponse({
        status: 'success',
        message: 'Successfully created multiple book files',
        data: new MultipleBookFilesData({
          bookFiles: createdFiles.map((file) => this.mapBookFileEntity(file)),
          totalCount: createdFiles.length
        })
      });
    } catch (error) {
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'One or more book files cannot be created because the referenced book or uploader does not exist'
        );
      }
      throw error;
    }
  }

  async findOne(id: string): Promise<GetBookFileByIdResponse> {
    const file = await this.findExisting(id);
    return new GetBookFileByIdResponse({
      status: 'success',
      message: 'Successfully fetched book file',
      data: this.mapBookFileEntity(file)
    });
  }

  async update(
    id: string,
    dto: UpdateBookFileDto
  ): Promise<UpdateBookFileResponse> {
    await this.findExisting(id);

    const data: Record<string, unknown> = {};

    if (dto.fileUrl !== undefined) data.fileUrl = dto.fileUrl.trim();
    if (dto.fileSizeByte !== undefined)
      data.fileSizeByte = BigInt(dto.fileSizeByte);
    if (dto.format !== undefined) data.format = dto.format;
    if (dto.language !== undefined) data.language = dto.language ?? null;
    if (dto.status !== undefined) data.status = dto.status;
    if (dto.downloadCount !== undefined) data.downloadCount = dto.downloadCount;
    if (dto.bookId !== undefined) data.bookId = dto.bookId ?? null;
    if (dto.uploaderId !== undefined) data.uploaderId = dto.uploaderId ?? null;

    try {
      const updated = await this.prisma.bookFile.update({
        where: { id },
        data,
        select: BOOK_FILE_SELECT
      });

      return new UpdateBookFileResponse({
        status: 'success',
        message: 'Successfully updated book file',
        data: this.mapBookFileEntity(updated)
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException(`Book file with id ${id} was not found`);
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Book file cannot be updated because the referenced book or uploader does not exist'
        );
      }
      throw error;
    }
  }

  async remove(id: string): Promise<DeleteBookFileResponse> {
    try {
      const deleted = await this.prisma.bookFile.delete({
        where: { id },
        select: { id: true }
      });

      return new DeleteBookFileResponse({
        status: 'success',
        message: 'Successfully deleted book file',
        data: new DeletedBookFileId({ id: deleted.id })
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException(`Book file with id ${id} was not found`);
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Cannot delete book file while related records reference it'
        );
      }
      throw error;
    }
  }

  private async findExisting(id: string): Promise<BookFileRow> {
    const file = await this.prisma.bookFile.findUnique({
      where: { id },
      select: BOOK_FILE_SELECT
    });

    if (!file) {
      throw new NotFoundException(`Book file with id ${id} was not found`);
    }

    return file;
  }

  private isRecordNotFound(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: unknown }).code === 'P2025'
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
