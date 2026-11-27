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
import {
  CreateAuthorResponse,
  CreatedAuthorId
} from './entities/create-author.response.js';
import {
  DeletedAuthorId,
  DeleteAuthorResponse
} from './entities/delete-author.response.js';
import { GetAuthorByIdResponse } from './entities/get-author-by-id.response.js';
import {
  UpdateAuthorResponse,
  UpdatedAuthorId
} from './entities/update-author.response.js';
import { CreateMultipleAuthorsDto } from './dto/create-multiple-authors.dto.js';
import {
  CreatedAuthorsIdsData,
  CreateMultipleAuthorsResponse
} from './entities/create-multiple-authors.response.js';
import { AuthorListItem } from './entities/author-list-item.entity.js';
import {
  isForeignKeyConstraintViolation,
  isRecordNotFound,
  isUniqueConstraintViolation
} from '../common/prisma/prisma-error.util.js';
import { normalizeOptionalText } from '../common/utils/string.util.js';
import { omitKeys } from '../common/utils/object.util.js';

const AUTHOR_SELECT = {
  id: true,
  nameTk: true,
  nameEn: true,
  nameRu: true,
  authorImage: true,
  aboutAuthorTk: true,
  aboutAuthorEn: true,
  aboutAuthorRu: true,
  birthYear: true,
  deathYear: true
} as const;

const AUTHOR_LIST_SELECT = omitKeys(AUTHOR_SELECT, [
  'aboutAuthorTk',
  'aboutAuthorEn',
  'aboutAuthorRu'
]);

interface BaseAuthorRow {
  id: string;
  nameTk: string;
  nameEn: string;
  nameRu: string;
  authorImage: string | null;
  birthYear: number;
  deathYear: number | null;
}

interface AuthorRow extends BaseAuthorRow {
  aboutAuthorTk: string | null;
  aboutAuthorEn: string | null;
  aboutAuthorRu: string | null;
}

@Injectable()
export class AuthorsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: GetAuthorsQueryDto): Promise<GetAllAuthorsResponse> {
    const { page, limit, search } = query;
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: ['En', 'Ru', 'Tk'].map((lang) => ({
            [`name${lang}`]: { contains: search, mode: 'insensitive' as const }
          }))
        }
      : undefined;

    const [authors, totalCount] = await Promise.all([
      this.prisma.author.findMany({
        where,
        select: AUTHOR_LIST_SELECT,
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
        authors: authors.map((author) => new AuthorListItem(author)),
        totalCount
      })
    });
  }

  async create(dto: CreateAuthorDto): Promise<CreateAuthorResponse> {
    try {
      const author = await this.prisma.author.create({
        data: this.formatAuthorPayload(dto),
        select: { id: true }
      });

      return new CreateAuthorResponse({
        status: 'success',
        message: 'Successfully created author',
        data: new CreatedAuthorId({ id: author.id })
      });
    } catch (error) {
      this.handleDatabaseError(error, 'Author');
    }
  }

  async createMany(
    dto: CreateMultipleAuthorsDto
  ): Promise<CreateMultipleAuthorsResponse> {
    try {
      const createdAuthors = await this.prisma.$transaction(
        dto.authors.map((authorDto) =>
          this.prisma.author.create({
            data: this.formatAuthorPayload(authorDto),
            select: { id: true }
          })
        )
      );

      return new CreateMultipleAuthorsResponse({
        status: 'success',
        message: 'Successfully created multiple authors',
        data: new CreatedAuthorsIdsData({
          authors: createdAuthors.map(
            (author) => new CreatedAuthorId({ id: author.id })
          ),
          totalCount: createdAuthors.length
        })
      });
    } catch (error) {
      this.handleDatabaseError(error, 'One or more authors');
    }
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

    const data: Record<string, unknown> = {};

    if (dto.nameEn !== undefined) data.nameEn = dto.nameEn.trim();
    if (dto.nameRu !== undefined) data.nameRu = dto.nameRu.trim();
    if (dto.nameTk !== undefined) data.nameTk = dto.nameTk.trim();
    if (dto.authorImage !== undefined) {
      data.authorImage = normalizeOptionalText(dto.authorImage);
    }
    if (dto.aboutAuthorEn !== undefined) {
      data.aboutAuthorEn = normalizeOptionalText(dto.aboutAuthorEn);
    }
    if (dto.aboutAuthorRu !== undefined) {
      data.aboutAuthorRu = normalizeOptionalText(dto.aboutAuthorRu);
    }

    if (dto.aboutAuthorTk !== undefined) {
      data.aboutAuthorTk = normalizeOptionalText(dto.aboutAuthorTk);
    }
    if (dto.birthYear !== undefined) data.birthYear = dto.birthYear;
    if (dto.deathYear !== undefined) data.deathYear = dto.deathYear;

    try {
      await this.prisma.author.update({
        where: { id },
        data
      });

      return new UpdateAuthorResponse({
        status: 'success',
        message: 'Successfully updated author',
        data: new UpdatedAuthorId({ id })
      });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException('Author not found');
      }
      if (isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Author cannot be updated because related records reference it'
        );
      }
      this.handleDatabaseError(error, 'Author', {
        action: 'update'
      });
    }
  }

  async remove(id: string): Promise<DeleteAuthorResponse> {
    try {
      await this.prisma.author.delete({
        where: { id }
      });

      return new DeleteAuthorResponse({
        status: 'success',
        message: 'Successfully deleted author',
        data: new DeletedAuthorId({ id })
      });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException('Author not found');
      }
      if (isForeignKeyConstraintViolation(error)) {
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

  private formatAuthorPayload(dto: CreateAuthorDto) {
    return {
      nameEn: dto.nameEn.trim(),
      nameRu: dto.nameRu.trim(),
      nameTk: dto.nameTk.trim(),
      authorImage: normalizeOptionalText(dto.authorImage),
      aboutAuthorEn: normalizeOptionalText(dto.aboutAuthorEn),
      aboutAuthorRu: normalizeOptionalText(dto.aboutAuthorRu),
      aboutAuthorTk: normalizeOptionalText(dto.aboutAuthorTk),
      birthYear: dto.birthYear,
      deathYear: dto.deathYear ?? null
    };
  }

  private handleDatabaseError(
    error: unknown,
    entityLabel: string,
    options: {
      action?: 'create' | 'update';
    } = {}
  ): never {
    if (isUniqueConstraintViolation(error)) {
      const action = options.action ?? 'create';

      throw new ConflictException(
        `${entityLabel} cannot be ${action}d because a record with the same name already exists`
      );
    }

    throw error;
  }
}
