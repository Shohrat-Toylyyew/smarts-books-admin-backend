import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSeriesDto } from './dto/create-series.dto.js';
import { GetSeriesQueryDto } from './dto/get-series-query.dto.js';
import { UpdateSeriesDto } from './dto/update-series.dto.js';
import { Series } from './entities/series.entity.js';
import {
  SeriesListData,
  GetAllSeriesResponse
} from './entities/get-all-series.response.js';
import { CreateSeriesResponse } from './entities/create-series.response.js';
import {
  DeletedSeriesId,
  DeleteSeriesResponse
} from './entities/delete-series.response.js';
import { GetSeriesByIdResponse } from './entities/get-series-by-id.response.js';
import { UpdateSeriesResponse } from './entities/update-series.response.js';
import {
  CreateMultipleSeriesResponse,
  MultipleSeriesData
} from './entities/create-multiple-series.response.js';
import { CreateMultipleSeriesDto } from './dto/create-multiple-series.dto.js';

const SERIES_SELECT = {
  id: true,
  nameEn: true,
  nameRu: true,
  nameTr: true,
  nameTk: true,
  aboutSerieEn: true,
  aboutSerieRu: true,
  aboutSerieTr: true,
  aboutSerieTk: true,
  startYear: true,
  endYear: true,
  authorId: true,
  createdAt: true,
  updatedAt: true
} as const;

interface SeriesRow {
  id: string;
  nameEn: string;
  nameRu: string;
  nameTr: string;
  nameTk: string;
  aboutSerieEn: string | null;
  aboutSerieRu: string | null;
  aboutSerieTr: string | null;
  aboutSerieTk: string | null;
  startYear: number | null;
  endYear: number | null;
  authorId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class SeriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: GetSeriesQueryDto): Promise<GetAllSeriesResponse> {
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

    const [series, totalCount] = await Promise.all([
      this.prisma.serie.findMany({
        where,
        select: SERIES_SELECT,
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit
      }),
      this.prisma.serie.count({ where })
    ]);

    return new GetAllSeriesResponse({
      status: 'success',
      message: 'Successfully fetched all series',
      data: new SeriesListData({
        series: series.map((s) => new Series(s)),
        totalCount
      })
    });
  }

  async create(dto: CreateSeriesDto): Promise<CreateSeriesResponse> {
    try {
      const serie = await this.prisma.serie.create({
        data: {
          nameEn: dto.nameEn.trim(),
          nameRu: dto.nameRu.trim(),
          nameTr: dto.nameTr.trim(),
          nameTk: dto.nameTk.trim(),
          aboutSerieEn: this.normalizeOptionalText(dto.aboutSerieEn),
          aboutSerieRu: this.normalizeOptionalText(dto.aboutSerieRu),
          aboutSerieTr: this.normalizeOptionalText(dto.aboutSerieTr),
          aboutSerieTk: this.normalizeOptionalText(dto.aboutSerieTk),
          startYear: dto.startYear ?? null,
          endYear: dto.endYear ?? null,
          authorId: dto.authorId ?? null
        },
        select: SERIES_SELECT
      });

      return new CreateSeriesResponse({
        status: 'success',
        message: 'Successfully created series',
        data: new Series(serie)
      });
    } catch (error) {
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'Series cannot be created because a series with the same name already exists'
        );
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Series cannot be created because the referenced author does not exist'
        );
      }
      throw error;
    }
  }

  async createMany(
    dto: CreateMultipleSeriesDto
  ): Promise<CreateMultipleSeriesResponse> {
    try {
      const createdSeries = await this.prisma.$transaction(
        dto.series.map((seriesDto) =>
          this.prisma.serie.create({
            data: {
              nameEn: seriesDto.nameEn.trim(),
              nameRu: seriesDto.nameRu.trim(),
              nameTr: seriesDto.nameTr.trim(),
              nameTk: seriesDto.nameTk.trim(),
              aboutSerieEn: this.normalizeOptionalText(seriesDto.aboutSerieEn),
              aboutSerieRu: this.normalizeOptionalText(seriesDto.aboutSerieRu),
              aboutSerieTr: this.normalizeOptionalText(seriesDto.aboutSerieTr),
              aboutSerieTk: this.normalizeOptionalText(seriesDto.aboutSerieTk),
              startYear: seriesDto.startYear ?? null,
              endYear: seriesDto.endYear ?? null,
              authorId: seriesDto.authorId ?? null
            },
            select: SERIES_SELECT
          })
        )
      );

      return new CreateMultipleSeriesResponse({
        status: 'success',
        message: 'Successfully created multiple series',
        data: new MultipleSeriesData({
          series: createdSeries.map((s) => new Series(s)),
          totalCount: createdSeries.length
        })
      });
    } catch (error) {
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'One or more series cannot be created because a series with the same name already exists'
        );
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'One or more series cannot be created because the referenced author does not exist'
        );
      }
      throw error;
    }
  }

  async findOne(id: string): Promise<GetSeriesByIdResponse> {
    const serie = await this.findExisting(id);

    return new GetSeriesByIdResponse({
      status: 'success',
      message: 'Successfully fetched series',
      data: new Series(serie)
    });
  }

  async update(
    id: string,
    dto: UpdateSeriesDto
  ): Promise<UpdateSeriesResponse> {
    await this.findExisting(id);

    const data: Record<string, unknown> = {};
    if (dto.nameEn !== undefined) data.nameEn = dto.nameEn.trim();
    if (dto.nameRu !== undefined) data.nameRu = dto.nameRu.trim();
    if (dto.nameTr !== undefined) data.nameTr = dto.nameTr.trim();
    if (dto.nameTk !== undefined) data.nameTk = dto.nameTk.trim();
    if (dto.aboutSerieEn !== undefined) {
      data.aboutSerieEn = this.normalizeOptionalText(dto.aboutSerieEn);
    }
    if (dto.aboutSerieRu !== undefined) {
      data.aboutSerieRu = this.normalizeOptionalText(dto.aboutSerieRu);
    }
    if (dto.aboutSerieTr !== undefined) {
      data.aboutSerieTr = this.normalizeOptionalText(dto.aboutSerieTr);
    }
    if (dto.aboutSerieTk !== undefined) {
      data.aboutSerieTk = this.normalizeOptionalText(dto.aboutSerieTk);
    }
    if (dto.startYear !== undefined) data.startYear = dto.startYear ?? null;
    if (dto.endYear !== undefined) data.endYear = dto.endYear ?? null;
    if (dto.authorId !== undefined) data.authorId = dto.authorId ?? null;

    try {
      const updated = await this.prisma.serie.update({
        where: { id },
        data,
        select: SERIES_SELECT
      });

      return new UpdateSeriesResponse({
        status: 'success',
        message: 'Successfully updated series',
        data: new Series(updated)
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Series not found');
      }
      if (this.isUniqueConstraintViolation(error)) {
        throw new ConflictException(
          'Series cannot be updated because a series with the same name already exists'
        );
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Series cannot be updated because the referenced author does not exist'
        );
      }
      throw error;
    }
  }

  async remove(id: string): Promise<DeleteSeriesResponse> {
    try {
      const deleted = await this.prisma.serie.delete({
        where: { id },
        select: { id: true }
      });

      return new DeleteSeriesResponse({
        status: 'success',
        message: 'Successfully deleted series',
        data: new DeletedSeriesId({ id: deleted.id })
      });
    } catch (error) {
      if (this.isRecordNotFound(error)) {
        throw new NotFoundException('Series not found');
      }
      if (this.isForeignKeyConstraintViolation(error)) {
        throw new ConflictException(
          'Cannot delete series while related records reference it'
        );
      }
      throw error;
    }
  }

  private async findExisting(id: string): Promise<SeriesRow> {
    const serie = await this.prisma.serie.findUnique({
      where: { id },
      select: SERIES_SELECT
    });

    if (!serie) {
      throw new NotFoundException('Series not found');
    }

    return serie;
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
