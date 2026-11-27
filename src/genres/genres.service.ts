import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGenreDto } from './dto/create-genre.dto.js';
import { CreateMultipleGenresDto } from './dto/create-multiple-genres.dto.js';
import { GetGenresQueryDto } from './dto/get-genres-query.dto.js';
import { UpdateGenreDto } from './dto/update-genre.dto.js';
import { Genre } from './entities/genre.entity.js';
import {
  CreatedGenreId,
  CreateGenreResponse
} from './entities/create-genre.response.js';
import {
  CreatedGenresIdsData,
  CreateMultipleGenresResponse
} from './entities/create-multiple-genres.response.js';
import {
  DeleteGenreResponse,
  DeletedGenreId
} from './entities/delete-genre.response.js';
import {
  GenresListData,
  GetAllGenresResponse
} from './entities/get-all-genres.response.js';
import { GetGenreByIdResponse } from './entities/get-genre-by-id.response.js';
import {
  UpdatedGenreId,
  UpdateGenreResponse
} from './entities/update-genre.response.js';
import {
  isForeignKeyConstraintViolation,
  isRecordNotFound,
  isUniqueConstraintViolation
} from '../common/prisma/prisma-error.util.js';

const GENRE_SELECT = {
  id: true,
  nameEn: true,
  nameRu: true,
  nameTk: true
} as const;

interface GenreRow {
  id: number;
  nameEn: string;
  nameRu: string;
  nameTk: string;
}

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: GetGenresQueryDto): Promise<GetAllGenresResponse> {
    const { page, limit, search } = query;
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: ['En', 'Ru', 'Tk'].map((lang) => ({
            [`name${lang}`]: { contains: search, mode: 'insensitive' as const }
          }))
        }
      : undefined;

    const [genres, totalCount] = await Promise.all([
      this.prisma.genre.findMany({
        where,
        select: GENRE_SELECT,
        orderBy: { id: 'desc' },
        skip,
        take: limit
      }),
      this.prisma.genre.count({ where })
    ]);

    return new GetAllGenresResponse({
      status: 'success',
      message: 'Successfully fetched all genres',
      data: new GenresListData({
        genres: genres.map((genre) => new Genre(genre)),
        totalCount
      })
    });
  }

  async create(dto: CreateGenreDto): Promise<CreateGenreResponse> {
    try {
      const genre = await this.prisma.genre.create({
        data: this.formatGenrePayload(dto),
        select: { id: true }
      });

      return new CreateGenreResponse({
        status: 'success',
        message: 'Successfully created genre',
        data: new CreatedGenreId({ id: genre.id })
      });
    } catch (error) {
      this.handleDatabaseError(error, 'Genre');
    }
  }

  async createMany(
    dto: CreateMultipleGenresDto
  ): Promise<CreateMultipleGenresResponse> {
    try {
      const createdGenres = await this.prisma.$transaction(
        dto.genres.map((genreDto) =>
          this.prisma.genre.create({
            data: this.formatGenrePayload(genreDto),
            select: { id: true }
          })
        )
      );

      return new CreateMultipleGenresResponse({
        status: 'success',
        message: 'Successfully created multiple genres',
        data: new CreatedGenresIdsData({
          genres: createdGenres.map(
            (genre) => new CreatedGenreId({ id: genre.id })
          ),
          totalCount: createdGenres.length
        })
      });
    } catch (error) {
      this.handleDatabaseError(error, 'One or more genres');
    }
  }

  async findOne(id: number): Promise<GetGenreByIdResponse> {
    const genre = await this.findExisting(id);

    return new GetGenreByIdResponse({
      status: 'success',
      message: 'Successfully fetched genre',
      data: new Genre(genre)
    });
  }

  async update(id: number, dto: UpdateGenreDto): Promise<UpdateGenreResponse> {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException(
        'At least one genre field must be provided'
      );
    }

    const data: Record<string, unknown> = {};

    if (dto.nameEn !== undefined) data.nameEn = dto.nameEn.trim();
    if (dto.nameRu !== undefined) data.nameRu = dto.nameRu.trim();
    if (dto.nameTk !== undefined) data.nameTk = dto.nameTk.trim();

    try {
      await this.prisma.genre.update({
        where: { id },
        data
      });

      return new UpdateGenreResponse({
        status: 'success',
        message: 'Successfully updated genre',
        data: new UpdatedGenreId({ id })
      });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException('Genre not found');
      }
      this.handleDatabaseError(error, 'Genre', {
        action: 'update'
      });
    }
  }

  async remove(id: number): Promise<DeleteGenreResponse> {
    try {
      await this.prisma.genre.delete({
        where: { id }
      });

      return new DeleteGenreResponse({
        status: 'success',
        message: 'Successfully deleted genre',
        data: new DeletedGenreId({ id })
      });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException('Genre not found');
      }
      if (isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Cannot delete genre while related books reference it'
        );
      }
      throw error;
    }
  }

  private async findExisting(id: number): Promise<GenreRow> {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      select: GENRE_SELECT
    });

    if (!genre) {
      throw new NotFoundException('Genre not found');
    }

    return genre;
  }

  private formatGenrePayload(dto: CreateGenreDto) {
    return {
      nameEn: dto.nameEn.trim(),
      nameRu: dto.nameRu.trim(),
      nameTk: dto.nameTk.trim()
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
