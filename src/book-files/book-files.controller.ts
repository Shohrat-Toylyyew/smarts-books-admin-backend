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
import {
  BookFileResponse,
  BookFilesListResponse,
  DeleteBookFileResponse
} from './entities/book-file-responses.js';

@ApiTags('Admin - Book Files')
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
  @ApiOkResponse({ type: BookFilesListResponse })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetBookFilesQueryDto) {
    return this.bookFilesService.findAll(query);
  }

  @Post('create-file')
  @ApiOperation({
    summary: 'Create a book file; admin-created files default to ACCEPTED'
  })
  @ApiCreatedResponse({ type: BookFileResponse })
  @ApiBadRequestResponse({
    description: 'Payload validation failed or related record does not exist'
  })
  create(@Body() dto: CreateBookFileDto) {
    return this.bookFilesService.create(dto);
  }

  @Get('get-file-by-id/:id')
  @ApiOperation({ summary: 'Get one book file by UUID' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: BookFileResponse })
  @ApiBadRequestResponse({ description: 'Invalid UUID' })
  @ApiNotFoundResponse({ description: 'Book file not found' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.bookFilesService.findOne(id);
  }

  @Patch('update-file/:id')
  @ApiOperation({ summary: 'Update file metadata or moderation status' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: BookFileResponse })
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
