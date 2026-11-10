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
import { CreateGenreResponse } from './entities/create-genre.response.js';
import {
  CreateMultipleGenresResponse,
  MultipleGenresData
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
import { UpdateGenreResponse } from './entities/update-genre.response.js';

const GENRE_SELECT = {
  id: true,
  nameEn: true,
  nameRu: true,
  nameTr: true,
  nameTk: true
} as const;

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: GetGenresQueryDto): Promise<GetAllGenresResponse> {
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
        data: {
          nameEn: dto.nameEn.trim(),
          nameRu: dto.nameRu.trim(),
          nameTr: dto.nameTr.trim(),
          nameTk: dto.nameTk.trim()
        },
        select: GENRE_SELECT
      });

      return new CreateGenreResponse({
        status: 'success',
        message: 'Successfully created genre',
        data: new Genre(genre)
      });
    } catch (error) {
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'Genre cannot be created because a genre with the same name already exists'
        );
      }
      throw error;
    }
  }

  async createMany(
    dto: CreateMultipleGenresDto
  ): Promise<CreateMultipleGenresResponse> {
    try {
      const createdGenres = await this.prisma.$transaction(
        dto.genres.map((genreDto) =>
          this.prisma.genre.create({
            data: {
              nameEn: genreDto.nameEn.trim(),
              nameRu: genreDto.nameRu.trim(),
              nameTr: genreDto.nameTr.trim(),
              nameTk: genreDto.nameTk.trim()
            },
            select: GENRE_SELECT
          })
        )
      );

      return new CreateMultipleGenresResponse({
        status: 'success',
        message: 'Successfully created multiple genres',
        data: new MultipleGenresData({
          genres: createdGenres.map((genre) => new Genre(genre)),
          totalCount: createdGenres.length
        })
      });
    } catch (error) {
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'One or more genres cannot be created because a genre with the same name already exists'
        );
      }
      throw error;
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
    const existing = await this.findExisting(id);
    const data: {
      nameEn?: string;
      nameRu?: string;
      nameTr?: string;
      nameTk?: string;
    } = {};

    if (dto.nameEn !== undefined) data.nameEn = dto.nameEn.trim();
    if (dto.nameRu !== undefined) data.nameRu = dto.nameRu.trim();
    if (dto.nameTr !== undefined) data.nameTr = dto.nameTr.trim();
    if (dto.nameTk !== undefined) data.nameTk = dto.nameTk.trim();

    if (Object.keys(data).length === 0) {
      throw new BadRequestException(
        'At least one genre field must be provided'
      );
    }

    try {
      const genre = await this.prisma.genre.update({
        where: { id: existing.id },
        data,
        select: GENRE_SELECT
      });

      return new UpdateGenreResponse({
        status: 'success',
        message: 'Successfully updated genre',
        data: new Genre(genre)
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Genre not found');
      }
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'Genre cannot be updated because a genre with the same name already exists'
        );
      }
      throw error;
    }
  }

  async remove(id: number): Promise<DeleteGenreResponse> {
    try {
      const genre = await this.prisma.genre.delete({
        where: { id },
        select: { id: true }
      });

      return new DeleteGenreResponse({
        status: 'success',
        message: 'Successfully deleted genre',
        data: new DeletedGenreId({ id: genre.id })
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Genre not found');
      }
      throw error;
    }
  }

  private async findExisting(id: number) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      select: GENRE_SELECT
    });

    if (!genre) {
      throw new NotFoundException('Genre not found');
    }

    return genre;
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
}
