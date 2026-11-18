import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js';
import { SeriesService } from './series.service.js';
import { CreateSeriesDto } from './dto/create-series.dto.js';
import { GetSeriesQueryDto } from './dto/get-series-query.dto.js';
import { UpdateSeriesDto } from './dto/update-series.dto.js';
import { CreateSeriesResponse } from './entities/create-series.response.js';
import { DeleteSeriesResponse } from './entities/delete-series.response.js';
import { GetAllSeriesResponse } from './entities/get-all-series.response.js';
import { GetSeriesByIdResponse } from './entities/get-series-by-id.response.js';
import { UpdateSeriesResponse } from './entities/update-series.response.js';
import { CreateMultipleSeriesResponse } from './entities/create-multiple-series.response.js';
import { CreateMultipleSeriesDto } from './dto/create-multiple-series.dto.js';

@ApiTags('Series')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  @Get('get-all-series')
  @ApiOperation({ summary: 'List series with pagination and search' })
  @ApiOkResponse({
    type: GetAllSeriesResponse,
    description: 'Successfully fetched all series'
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetSeriesQueryDto): Promise<GetAllSeriesResponse> {
    return this.seriesService.findAll(query);
  }

  @Post('create-series')
  @ApiOperation({ summary: 'Create a series' })
  @ApiCreatedResponse({
    type: CreateSeriesResponse,
    description: 'Successfully created series'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({
    description: 'Series cannot be created because of a unique constraint'
  })
  create(
    @Body() createSeriesDto: CreateSeriesDto
  ): Promise<CreateSeriesResponse> {
    return this.seriesService.create(createSeriesDto);
  }

  @Post('create-multiple-series')
  @ApiOperation({ summary: 'Create multiple series at once' })
  @ApiCreatedResponse({
    type: CreateMultipleSeriesResponse,
    description: 'Successfully created multiple series'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({
    description:
      'Series cannot be created because of a unique or foreign key constraint'
  })
  createMany(
    @Body() dto: CreateMultipleSeriesDto
  ): Promise<CreateMultipleSeriesResponse> {
    return this.seriesService.createMany(dto);
  }

  @Get('get-series-by-id/:id')
  @ApiOperation({ summary: 'Fetch a series by UUID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: GetSeriesByIdResponse,
    description: 'Successfully fetched series'
  })
  @ApiBadRequestResponse({ description: 'Invalid series UUID' })
  @ApiNotFoundResponse({ description: 'Series not found' })
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string
  ): Promise<GetSeriesByIdResponse> {
    return this.seriesService.findOne(id);
  }

  @Patch('update-series/:id')
  @ApiOperation({ summary: 'Update a series (partial update)' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: UpdateSeriesResponse,
    description: 'Successfully updated series'
  })
  @ApiBadRequestResponse({
    description: 'Invalid series UUID or payload validation failed'
  })
  @ApiNotFoundResponse({ description: 'Series not found' })
  @ApiConflictResponse({
    description: 'Series cannot be updated because of a database constraint'
  })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateSeriesDto: UpdateSeriesDto
  ): Promise<UpdateSeriesResponse> {
    return this.seriesService.update(id, updateSeriesDto);
  }

  @Delete('delete-series/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a series by UUID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: DeleteSeriesResponse,
    description: 'Successfully deleted series'
  })
  @ApiBadRequestResponse({ description: 'Invalid series UUID' })
  @ApiNotFoundResponse({ description: 'Series not found' })
  @ApiConflictResponse({
    description: 'Series cannot be deleted while related records reference it'
  })
  remove(
    @Param('id', new ParseUUIDPipe()) id: string
  ): Promise<DeleteSeriesResponse> {
    return this.seriesService.remove(id);
  }
}
