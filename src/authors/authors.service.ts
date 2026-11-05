import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAuthorDto } from './dto/create-author.dto.js';
import { GetAuthorsQueryDto } from './dto/get-authors-query.dto.js';
import { UpdateAuthorDto } from './dto/update-author.dto.js';
import { Author } from './entities/author.entity.js';
import {
  AuthorsListData,
  GetAllAuthorsResponse
} from './entities/get-all-authors.response.js';
import { CreateAuthorResponse } from './entities/create-author.response.js';
import {
  DeletedAuthorId,
  DeleteAuthorResponse
} from './entities/delete-author.response.js';
import { GetAuthorByIdResponse } from './entities/get-author-by-id.response.js';
import { UpdateAuthorResponse } from './entities/update-author.response.js';

const AUTHOR_SELECT = {
  id: true,
  nameEn: true,
  nameRu: true,
  nameTr: true,
  nameTk: true,
  authorImage: true,
  aboutAuthorEn: true,
  aboutAuthorRu: true,
  aboutAuthorTr: true,
  aboutAuthorTk: true,
  birthYear: true,
  deathYear: true
} as const;

interface AuthorRow {
  id: string;
  nameEn: string;
  nameRu: string;
  nameTr: string;
  nameTk: string;
  authorImage: string | null;
  aboutAuthorEn: string | null;
  aboutAuthorRu: string | null;
  aboutAuthorTr: string | null;
  aboutAuthorTk: string | null;
  birthYear: number;
  deathYear: number | null;
}

@Injectable()
export class AuthorsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: GetAuthorsQueryDto): Promise<GetAllAuthorsResponse> {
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

    const [authors, totalCount] = await Promise.all([
      this.prisma.author.findMany({
        where,
        select: AUTHOR_SELECT,
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit
      }),
      this.prisma.author.count({ where })
    ]);

    return new GetAllAuthorsResponse({
      status: 'success',
      message: 'Successfully fetched all authors',
      data: new AuthorsListData({
        authors: authors.map((author) => new Author(author)),
        totalCount
      })
    });
  }

  async create(dto: CreateAuthorDto): Promise<CreateAuthorResponse> {
    const author = await this.prisma.author.create({
      data: {
        nameEn: dto.nameEn.trim(),
        nameRu: dto.nameRu.trim(),
        nameTr: dto.nameTr.trim(),
        nameTk: dto.nameTk.trim(),
        authorImage: this.normalizeOptionalText(dto.authorImage),
        aboutAuthorEn: this.normalizeOptionalText(dto.aboutAuthorEn),
        aboutAuthorRu: this.normalizeOptionalText(dto.aboutAuthorRu),
        aboutAuthorTr: this.normalizeOptionalText(dto.aboutAuthorTr),
        aboutAuthorTk: this.normalizeOptionalText(dto.aboutAuthorTk),
        birthYear: dto.birthYear,
        deathYear: dto.deathYear ?? null
      },
      select: AUTHOR_SELECT
    });

    return new CreateAuthorResponse({
      status: 'success',
      message: 'Successfully created author',
      data: new Author(author)
    });
  }

  async findOne(id: string): Promise<GetAuthorByIdResponse> {
    const author = await this.findExisting(id);

    return new GetAuthorByIdResponse({
      status: 'success',
      message: 'Successfully fetched author',
      data: new Author(author)
    });
  }

  async update(
    id: string,
    dto: UpdateAuthorDto
  ): Promise<UpdateAuthorResponse> {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('At least one field must be provided');
    }

    const existing = await this.findExisting(id);
    const data: {
      nameEn?: string;
      nameRu?: string;
      nameTr?: string;
      nameTk?: string;
      authorImage?: string | null;
      aboutAuthorEn?: string | null;
      aboutAuthorRu?: string | null;
      aboutAuthorTr?: string | null;
      aboutAuthorTk?: string | null;
      birthYear?: number;
      deathYear?: number | null;
    } = {};

    if (dto.nameEn !== undefined) data.nameEn = dto.nameEn.trim();
    if (dto.nameRu !== undefined) data.nameRu = dto.nameRu.trim();
    if (dto.nameTr !== undefined) data.nameTr = dto.nameTr.trim();
    if (dto.nameTk !== undefined) data.nameTk = dto.nameTk.trim();
    if (dto.authorImage !== undefined) {
      data.authorImage = this.normalizeOptionalText(dto.authorImage);
    }
    if (dto.aboutAuthorEn !== undefined) {
      data.aboutAuthorEn = this.normalizeOptionalText(dto.aboutAuthorEn);
    }
    if (dto.aboutAuthorRu !== undefined) {
      data.aboutAuthorRu = this.normalizeOptionalText(dto.aboutAuthorRu);
    }
    if (dto.aboutAuthorTr !== undefined) {
      data.aboutAuthorTr = this.normalizeOptionalText(dto.aboutAuthorTr);
    }
    if (dto.aboutAuthorTk !== undefined) {
      data.aboutAuthorTk = this.normalizeOptionalText(dto.aboutAuthorTk);
    }
    if (dto.birthYear !== undefined) data.birthYear = dto.birthYear;
    if (dto.deathYear !== undefined) data.deathYear = dto.deathYear;

    try {
      const updated = await this.prisma.author.update({
        where: { id: existing.id },
        data,
        select: AUTHOR_SELECT
      });

      return new UpdateAuthorResponse({
        status: 'success',
        message: 'Successfully updated author',
        data: new Author(updated)
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Author not found');
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Author cannot be updated because related records reference it'
        );
      }
      throw error;
    }
  }

  async remove(id: string): Promise<DeleteAuthorResponse> {
    try {
      const deleted = await this.prisma.author.delete({
        where: { id },
        select: { id: true }
      });

      return new DeleteAuthorResponse({
        status: 'success',
        message: 'Successfully deleted author',
        data: new DeletedAuthorId({ id: deleted.id })
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Author not found');
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Cannot delete author while books or series reference this author'
        );
      }
      throw error;
    }
  }

  private async findExisting(id: string): Promise<AuthorRow> {
    const author = await this.prisma.author.findUnique({
      where: { id },
      select: AUTHOR_SELECT
    });

    if (!author) {
      throw new NotFoundException('Author not found');
    }

    return author;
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

  private isForeignKeyConstraintViolation(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: unknown }).code === 'P2003'
    );
  }
}
