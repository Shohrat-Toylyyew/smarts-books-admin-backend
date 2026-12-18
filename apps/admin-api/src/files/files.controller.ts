import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { FilesService } from './files.service.js';
import { type FastifyRequest } from 'fastify';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
  ApiConsumes,
  ApiBody
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js';
import { UploadDocumentResponse } from './entities/upload-document.response.js';
import { UploadImageResponse } from './entities/upload-image.response.js';
import { UploadDocumentDto } from './dto/upload-document.dto.js';
import { UploadImageDto } from './dto/upload-image.dto.js';
import { DeleteFileDto } from './dto/delete-file.dto.js';
import { DeleteFileResponse } from './entities/delete-file.response.js';

@ApiTags('Files')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload-document')
  @ApiOperation({ summary: 'Upload a book document file (EPUB, PDF, etc.)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadDocumentDto })
  @ApiCreatedResponse({
    type: UploadDocumentResponse,
    description: 'Document successfully uploaded with size and format metadata'
  })
  @ApiBadRequestResponse({ description: 'No file uploaded or invalid format' })
  async uploadDocument(@Req() req: FastifyRequest) {
    return this.filesService.uploadDocument(req);
  }

  @Post('upload-image')
  @ApiOperation({ summary: 'Upload an image file' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadImageDto })
  @ApiCreatedResponse({
    type: UploadImageResponse,
    description: 'Image successfully uploaded'
  })
  @ApiBadRequestResponse({
    description: 'No file uploaded or missing category'
  })
  async uploadImage(@Req() req: FastifyRequest) {
    return this.filesService.uploadImage(req);
  }

  @Post('delete-document')
  @ApiOperation({ summary: 'Delete a book document file by its relative path' })
  @ApiBody({ type: DeleteFileDto })
  @ApiCreatedResponse({
    type: DeleteFileResponse,
    description: 'Document successfully deleted from storage'
  })
  @ApiBadRequestResponse({ description: 'Invalid file path or file not found' })
  async deleteDocument(@Body() dto: DeleteFileDto) {
    return this.filesService.deleteDocument(dto);
  }

  @Post('delete-image')
  @ApiOperation({ summary: 'Delete an image file by its relative path' })
  @ApiBody({ type: DeleteFileDto })
  @ApiCreatedResponse({
    type: DeleteFileResponse,
    description: 'Image successfully deleted from storage'
  })
  @ApiBadRequestResponse({ description: 'Invalid file path or file not found' })
  async deleteImage(@Body() dto: DeleteFileDto) {
    return this.filesService.deleteImage(dto);
  }
}
