import { Injectable, BadRequestException } from '@nestjs/common';
import { FileStorageService } from '@app/common/file-storage.service.js';
import { type FastifyRequest } from 'fastify';
import { DeleteFileDto } from './dto/delete-file.dto.js';

@Injectable()
export class FilesService {
  constructor(private readonly fileStorageService: FileStorageService) {}

  async uploadDocument(req: FastifyRequest) {
    const data = await req.file();
    if (!data) throw new BadRequestException('No file uploaded');

    const buffer = await data.toBuffer();

    const ext = data.filename.split('.').pop();
    if (!ext) {
      throw new BadRequestException(
        'Unable to determine file format from filename extension'
      );
    }

    const { filePath, fileSizeByte, format } =
      await this.fileStorageService.saveDocument({
        buffer,
        filename: data.filename,
        format: ext
      });

    return {
      success: true,
      filePath,
      fileSizeByte,
      format
    };
  }

  async uploadImage(req: FastifyRequest) {
    const data = await req.file();
    if (!data) throw new BadRequestException('No file uploaded');

    const buffer = await data.toBuffer();

    const categoryField =
      (data.fields?.category as any)?.value ||
      (req.body as any)?.category ||
      (req.query as any)?.category;

    if (!categoryField) {
      throw new BadRequestException(
        'Category field is required (e.g., cover, author, user, admin)'
      );
    }

    const filePath = await this.fileStorageService.saveImage({
      buffer,
      filename: data.filename,
      category: categoryField
    });

    return { success: true, filePath };
  }

  async deleteDocument(dto: DeleteFileDto) {
    await this.fileStorageService.deleteFile(dto.filePath);
    return {
      success: true,
      message: 'Document successfully deleted'
    };
  }

  async deleteImage(dto: DeleteFileDto) {
    await this.fileStorageService.deleteFile(dto.filePath);
    return {
      success: true,
      message: 'Image successfully deleted'
    };
  }
}
