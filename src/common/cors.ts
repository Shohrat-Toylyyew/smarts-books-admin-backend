import type { FastifyCorsOptions } from '@fastify/cors';
import { ConfigService } from '@nestjs/config';

export const DEFAULT_CORS_ORIGINS: readonly string[] = [
  'http://localhost:3000',
  'http://127.0.0.1:3000'
];

export const CORS_ORIGIN_WILDCARD = '*';

export const CORS_METHODS: readonly string[] = [
  'GET',
  'HEAD',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'OPTIONS'
];

export const CORS_MAX_AGE = 86_400;

export function resolveCorsOrigins(configService: ConfigService): string[] {
  const configured = (configService.get<string>('CORS_ORIGINS') ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter((origin) => origin.length > 0);

  return configured.length > 0 ? configured : [...DEFAULT_CORS_ORIGINS];
}

export function buildCorsOptions(
  configService: ConfigService
): FastifyCorsOptions {
  const origins = resolveCorsOrigins(configService);

  const origin: FastifyCorsOptions['origin'] = origins.includes(
    CORS_ORIGIN_WILDCARD
  )
    ? true
    : origins;

  return {
    origin,
    methods: [...CORS_METHODS],
    credentials: true,
    maxAge: CORS_MAX_AGE
  };
}
