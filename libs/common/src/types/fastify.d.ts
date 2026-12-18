import 'fastify';
import type { MultipartFile, MultipartValue } from '@fastify/multipart';

declare module 'fastify' {
  interface FastifyRequest {
    file(): Promise<MultipartFile | undefined>;
    files(): AsyncIterableIterator<MultipartFile>;
    parts(): AsyncIterableIterator<MultipartFile | MultipartValue<any>>;
  }
}
