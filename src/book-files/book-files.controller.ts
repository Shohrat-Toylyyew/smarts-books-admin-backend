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
import { BookFilesService } from './book-files.service.js';
import { CreateBookFileDto } from './dto/create-book-file.dto.js';
import { UpdateBookFileDto } from './dto/update-book-file.dto.js';
import { GetBookFilesQueryDto } from './dto/get-book-files-query.dto.js';
import { GetAllBookFilesResponse } from './entities/get-all-book-files.response.js';
import { CreateBookFileResponse } from './entities/create-book-file.response.js';
import { GetBookFileByIdResponse } from './entities/get-book-file-by-id.response.js';
import { UpdateBookFileResponse } from './entities/update-book-file.response.js';
import { DeleteBookFileResponse } from './entities/delete-book-file.response.js';
import { CreateMultipleBookFilesDto } from './dto/create-multiple-book-files.dto.js';
import { CreateMultipleBookFilesResponse } from './entities/create-multiple-book-files.response.js';

@ApiTags('Book Files')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('book-files')
export class BookFilesController {
  constructor(private readonly bookFilesService: BookFilesService) {}

  @Get('get-all-files')
  @ApiOperation({
    summary: 'List book files with pagination and optional filters'
  })
  @ApiOkResponse({ type: GetAllBookFilesResponse })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetBookFilesQueryDto) {
    return this.bookFilesService.findAll(query);
  }

  @Post('create-file')
  @ApiOperation({
    summary: 'Create a book file; admin-created files default to ACCEPTED'
  })
  @ApiCreatedResponse({ type: CreateBookFileResponse })
  @ApiBadRequestResponse({
    description: 'Payload validation failed or related record does not exist'
  })
  create(@Body() dto: CreateBookFileDto) {
    return this.bookFilesService.create(dto);
  }

  @Post('create-multiple-book-files')
  @ApiOperation({ summary: 'Create multiple book files at once' })
  @ApiCreatedResponse({
    type: CreateMultipleBookFilesDto,
    description: 'Successfully created multiple books'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({
    description:
      'Book file cannot be created because of a unique or foreign key constraint'
  })
  createMany(
    @Body() dto: CreateMultipleBookFilesDto
  ): Promise<CreateMultipleBookFilesResponse> {
    return this.bookFilesService.createMany(dto);
  }

  @Get('get-file-by-id/:id')
  @ApiOperation({ summary: 'Get one book file by UUID' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: GetBookFileByIdResponse })
  @ApiBadRequestResponse({ description: 'Invalid UUID' })
  @ApiNotFoundResponse({ description: 'Book file not found' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.bookFilesService.findOne(id);
  }

  @Patch('update-file/:id')
  @ApiOperation({ summary: 'Update file metadata or moderation status' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: UpdateBookFileResponse })
  @ApiBadRequestResponse({ description: 'Invalid UUID or payload' })
  @ApiNotFoundResponse({ description: 'Book file not found' })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateBookFileDto
  ) {
    return this.bookFilesService.update(id, dto);
  }

  @Delete('delete-file/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a book file record' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: DeleteBookFileResponse })
  @ApiNotFoundResponse({ description: 'Book file not found' })
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.bookFilesService.remove(id);
  }
}
