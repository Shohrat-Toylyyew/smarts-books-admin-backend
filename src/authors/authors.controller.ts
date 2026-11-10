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
import { AuthorsService } from './authors.service.js';
import { CreateAuthorDto } from './dto/create-author.dto.js';
import { GetAuthorsQueryDto } from './dto/get-authors-query.dto.js';
import { UpdateAuthorDto } from './dto/update-author.dto.js';
import { CreateAuthorResponse } from './entities/create-author.response.js';
import { DeleteAuthorResponse } from './entities/delete-author.response.js';
import { GetAllAuthorsResponse } from './entities/get-all-authors.response.js';
import { GetAuthorByIdResponse } from './entities/get-author-by-id.response.js';
import { UpdateAuthorResponse } from './entities/update-author.response.js';
import { CreateMultipleAuthorsResponse } from './entities/create-multiple-authors.response.js';
import { CreateMultipleAuthorsDto } from './dto/create-multiple-authors.dto.js';

@ApiTags('Authors')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Get('get-all-authors')
  @ApiOperation({ summary: 'List authors with pagination and search' })
  @ApiOkResponse({
    type: GetAllAuthorsResponse,
    description: 'Successfully fetched all authors'
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetAuthorsQueryDto): Promise<GetAllAuthorsResponse> {
    return this.authorsService.findAll(query);
  }

  @Post('create-author')
  @ApiOperation({ summary: 'Create an author' })
  @ApiCreatedResponse({
    type: CreateAuthorResponse,
    description: 'Successfully created author'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  create(
    @Body() createAuthorDto: CreateAuthorDto
  ): Promise<CreateAuthorResponse> {
    return this.authorsService.create(createAuthorDto);
  }

  @Post('create-multiple-authors')
  @ApiOperation({ summary: 'Create multiple authors at once' })
  @ApiCreatedResponse({
    type: CreateMultipleAuthorsResponse,
    description: 'Successfully created multiple authors'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({
    description:
      'Authors cannot be created because of a unique constraint violation'
  })
  createMany(
    @Body() dto: CreateMultipleAuthorsDto
  ): Promise<CreateMultipleAuthorsResponse> {
    return this.authorsService.createMany(dto);
  }

  @Get('get-author-by-id/:id')
  @ApiOperation({ summary: 'Fetch an author by UUID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: GetAuthorByIdResponse,
    description: 'Successfully fetched author'
  })
  @ApiBadRequestResponse({ description: 'Invalid author UUID' })
  @ApiNotFoundResponse({ description: 'Author not found' })
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string
  ): Promise<GetAuthorByIdResponse> {
    return this.authorsService.findOne(id);
  }

  @Patch('update-author/:id')
  @ApiOperation({ summary: 'Update an author (partial update)' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: UpdateAuthorResponse,
    description: 'Successfully updated author'
  })
  @ApiBadRequestResponse({
    description: 'Invalid author UUID or payload validation failed'
  })
  @ApiNotFoundResponse({ description: 'Author not found' })
  @ApiConflictResponse({
    description: 'Author cannot be updated because of a database constraint'
  })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateAuthorDto: UpdateAuthorDto
  ): Promise<UpdateAuthorResponse> {
    return this.authorsService.update(id, updateAuthorDto);
  }

  @Delete('delete-author/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete an author by UUID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: DeleteAuthorResponse,
    description: 'Successfully deleted author'
  })
  @ApiBadRequestResponse({ description: 'Invalid author UUID' })
  @ApiNotFoundResponse({ description: 'Author not found' })
  @ApiConflictResponse({
    description: 'Author cannot be deleted while related records reference it'
  })
  remove(
    @Param('id', new ParseUUIDPipe()) id: string
  ): Promise<DeleteAuthorResponse> {
    return this.authorsService.remove(id);
  }
}
