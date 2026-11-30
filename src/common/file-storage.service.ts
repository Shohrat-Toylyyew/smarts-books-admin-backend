import { Injectable, BadRequestException } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join, resolve } from 'path';
import * as crypto from 'crypto';
import sharp from 'sharp';
import { BookFormat } from '../generated/prisma/enums.js';

@Injectable()
export class FileStorageService {
  private readonly uploadRoot = join(process.cwd(), 'uploads');

  async saveDocument(fileData: {
    buffer: Buffer;
    filename: string;
    format: string;
  }): Promise<{ filePath: string; fileSizeByte: number; format: BookFormat }> {
    const formatUpper = fileData.format.toUpperCase();

    if (!Object.values(BookFormat).includes(formatUpper as BookFormat)) {
      throw new BadRequestException(
        `Invalid document format: "${fileData.format}". Allowed formats are: ${Object.values(BookFormat).join(', ')}`
      );
    }

    const formatFolder = formatUpper.toLowerCase();
    const targetDir = join(this.uploadRoot, 'documents', formatFolder);

    await fs.mkdir(targetDir, { recursive: true });

    const uniqueSuffix = crypto.randomUUID();
    const ext = fileData.filename.split('.').pop() || formatFolder;
    const sanitizedFilename = `${Date.now()}-${uniqueSuffix}.${ext}`;
    const fullPath = join(targetDir, sanitizedFilename);

    await fs.writeFile(fullPath, fileData.buffer);

    return {
      filePath: `documents/${formatFolder}/${sanitizedFilename}`,
      fileSizeByte: fileData.buffer.length, // Exact file size in bytes
      format: formatUpper as BookFormat
    };
  }

  async saveImage(fileData: {
    buffer: Buffer;
    filename: string;
    category: string;
  }): Promise<string> {
    const allowedCategories = ['user', 'admin', 'cover', 'author'];
    if (!allowedCategories.includes(fileData.category)) {
      throw new BadRequestException('Invalid image category folder');
    }

    const targetDir = join(this.uploadRoot, 'images', fileData.category);
    await fs.mkdir(targetDir, { recursive: true });

    const uniqueSuffix = crypto.randomUUID();
    const filename = `${Date.now()}-${uniqueSuffix}.webp`;
    const fullPath = join(targetDir, filename);

    try {
      await sharp(fileData.buffer)
        .resize({ width: 800, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(fullPath);
    } catch (error) {
      throw new BadRequestException(
        'Invalid or unsupported image file. Please upload a valid image (JPEG, PNG, WebP, etc.).',
        { cause: error }
      );
    }

    return `images/${fileData.category}/${filename}`;
  }

  async deleteFile(filePath: string): Promise<void> {
    if (!filePath) {
      throw new BadRequestException('File path is required');
    }

    const resolvedRoot = resolve(this.uploadRoot);
    const resolvedPath = resolve(this.uploadRoot, filePath);

    // Security: Prevent path traversal attacks (e.g. passing "../../package.json")
    if (!resolvedPath.startsWith(resolvedRoot)) {
      throw new BadRequestException(
        'Invalid file path: outside upload directory'
      );
    }

    try {
      await fs.unlink(resolvedPath);
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        throw new BadRequestException('File not found on disk');
      }
      throw error;
    }
  }
}
