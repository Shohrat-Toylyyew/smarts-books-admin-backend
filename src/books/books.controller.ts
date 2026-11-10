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
import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { GetBooksQueryDto } from './dto/get-books-query.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { CreateBookResponse } from './entities/create-book.response.js';
import { DeleteBookResponse } from './entities/delete-book.response.js';
import { GetAllBooksResponse } from './entities/get-all-books.response.js';
import { GetBookByIdResponse } from './entities/get-book-by-id.response.js';
import { UpdateBookResponse } from './entities/update-book.response.js';
import { CreateMultipleBooksResponse } from './entities/create-multiple-books.response.js';
import { CreateMultipleBooksDto } from './dto/create-multiple-books.dto.js';

@ApiTags('Books')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get('get-all-books')
  @ApiOperation({ summary: 'List books with pagination and search' })
  @ApiOkResponse({
    type: GetAllBooksResponse,
    description: 'Successfully fetched all books'
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetBooksQueryDto): Promise<GetAllBooksResponse> {
    return this.booksService.findAll(query);
  }

  @Post('create-book')
  @ApiOperation({ summary: 'Create a book' })
  @ApiCreatedResponse({
    type: CreateBookResponse,
    description: 'Successfully created book'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({
    description: 'Book cannot be created because of a unique constraint'
  })
  create(@Body() createBookDto: CreateBookDto): Promise<CreateBookResponse> {
    return this.booksService.create(createBookDto);
  }

  @Post('create-multiple-books')
  @ApiOperation({ summary: 'Create multiple books at once' })
  @ApiCreatedResponse({
    type: CreateMultipleBooksResponse,
    description: 'Successfully created multiple books'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({
    description:
      'Books cannot be created because of a unique or foreign key constraint'
  })
  createMany(
    @Body() dto: CreateMultipleBooksDto
  ): Promise<CreateMultipleBooksResponse> {
    return this.booksService.createMany(dto);
  }

  @Get('get-book-by-id/:id')
  @ApiOperation({ summary: 'Fetch a book by UUID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: GetBookByIdResponse,
    description: 'Successfully fetched book'
  })
  @ApiBadRequestResponse({ description: 'Invalid book UUID' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string
  ): Promise<GetBookByIdResponse> {
    return this.booksService.findOne(id);
  }

  @Patch('update-book/:id')
  @ApiOperation({ summary: 'Update a book (partial update)' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: UpdateBookResponse,
    description: 'Successfully updated book'
  })
  @ApiBadRequestResponse({
    description: 'Invalid book UUID or payload validation failed'
  })
  @ApiNotFoundResponse({ description: 'Book not found' })
  @ApiConflictResponse({
    description: 'Book cannot be updated because of a database constraint'
  })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateBookDto: UpdateBookDto
  ): Promise<UpdateBookResponse> {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete('delete-book/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a book by UUID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: DeleteBookResponse,
    description: 'Successfully deleted book'
  })
  @ApiBadRequestResponse({ description: 'Invalid book UUID' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  @ApiConflictResponse({
    description: 'Book cannot be deleted while related records reference it'
  })
  remove(
    @Param('id', new ParseUUIDPipe()) id: string
  ): Promise<DeleteBookResponse> {
    return this.booksService.remove(id);
  }
}
