import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js';
import { CreateGenreDto } from './dto/create-genre.dto.js';
import { GetGenresQueryDto } from './dto/get-genres-query.dto.js';
import { UpdateGenreDto } from './dto/update-genre.dto.js';
import { CreateGenreResponse } from './entities/create-genre.response.js';
import { DeleteGenreResponse } from './entities/delete-genre.response.js';
import { GetAllGenresResponse } from './entities/get-all-genres.response.js';
import { GetGenreByIdResponse } from './entities/get-genre-by-id.response.js';
import { UpdateGenreResponse } from './entities/update-genre.response.js';
import { GenresService } from './genres.service.js';
import { CreateMultipleGenresDto } from './dto/create-multiple-genres.dto.js';
import { CreateMultipleGenresResponse } from './entities/create-multiple-genres.response.js';
import { ApiConflictResponse } from '@nestjs/swagger';

@ApiTags('Genres')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get('get-all-genres')
  @ApiOperation({ summary: 'List genres with pagination and optional search' })
  @ApiOkResponse({
    type: GetAllGenresResponse,
    description: 'Successfully fetched all genres'
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetGenresQueryDto): Promise<GetAllGenresResponse> {
    return this.genresService.findAll(query);
  }

  @Post('create-genre')
  @ApiOperation({ summary: 'Create a genre' })
  @ApiCreatedResponse({
    type: CreateGenreResponse,
    description: 'Successfully created genre'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  create(@Body() dto: CreateGenreDto): Promise<CreateGenreResponse> {
    return this.genresService.create(dto);
  }

  @Post('create-multiple-genres')
  @ApiOperation({ summary: 'Create multiple genres at once' })
  @ApiCreatedResponse({
    type: CreateMultipleGenresResponse,
    description: 'Successfully created multiple genres'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({
    description:
      'Genres cannot be created because of a unique name constraint violation'
  })
  createMany(
    @Body() dto: CreateMultipleGenresDto
  ): Promise<CreateMultipleGenresResponse> {
    return this.genresService.createMany(dto);
  }

  @Get('get-genre-by-id/:id')
  @ApiOperation({ summary: 'Fetch a genre by numeric id' })
  @ApiParam({ name: 'id', type: 'integer', example: 1 })
  @ApiOkResponse({
    type: GetGenreByIdResponse,
    description: 'Successfully fetched genre'
  })
  @ApiBadRequestResponse({ description: 'Genre id must be an integer' })
  @ApiNotFoundResponse({ description: 'Genre not found' })
  findOne(
    @Param('id', ParseIntPipe) id: number
  ): Promise<GetGenreByIdResponse> {
    return this.genresService.findOne(id);
  }

  @Patch('update-genre/:id')
  @ApiOperation({ summary: 'Update a genre (partial update)' })
  @ApiParam({ name: 'id', type: 'integer', example: 1 })
  @ApiOkResponse({
    type: UpdateGenreResponse,
    description: 'Successfully updated genre'
  })
  @ApiBadRequestResponse({
    description: 'Invalid id, invalid payload, or no fields provided'
  })
  @ApiNotFoundResponse({ description: 'Genre not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGenreDto
  ): Promise<UpdateGenreResponse> {
    return this.genresService.update(id, dto);
  }

  @Delete('delete-genre/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a genre by numeric id' })
  @ApiParam({ name: 'id', type: 'integer', example: 1 })
  @ApiOkResponse({
    type: DeleteGenreResponse,
    description: 'Successfully deleted genre'
  })
  @ApiBadRequestResponse({ description: 'Genre id must be an integer' })
  @ApiNotFoundResponse({ description: 'Genre not found' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<DeleteGenreResponse> {
    return this.genresService.remove(id);
  }
}
