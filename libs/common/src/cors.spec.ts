import { ConfigService } from '@nestjs/config';
import {
  buildCorsOptions,
  CORS_MAX_AGE,
  CORS_METHODS,
  DEFAULT_CORS_ORIGINS,
  resolveCorsOrigins
} from './cors.js';

function configServiceWith(corsOrigins?: string): ConfigService {
  return {
    get: (key: string) => (key === 'CORS_ORIGINS' ? corsOrigins : undefined)
  } as unknown as ConfigService;
}

describe('resolveCorsOrigins', () => {
  it('falls back to the local frontend origins when CORS_ORIGINS is not set', () => {
    expect(resolveCorsOrigins(configServiceWith(undefined))).toEqual([
      ...DEFAULT_CORS_ORIGINS
    ]);
  });

  it('falls back to the local frontend origins when CORS_ORIGINS is blank', () => {
    expect(resolveCorsOrigins(configServiceWith('   '))).toEqual([
      ...DEFAULT_CORS_ORIGINS
    ]);
  });

  it('splits, trims and normalises a comma separated list', () => {
    expect(
      resolveCorsOrigins(
        configServiceWith(
          ' http://localhost:3000/ , https://admin.night-city.dev ,, '
        )
      )
    ).toEqual(['http://localhost:3000', 'https://admin.night-city.dev']);
  });

  it('keeps the wildcard so every origin can be allowed', () => {
    expect(resolveCorsOrigins(configServiceWith('*'))).toEqual(['*']);
  });
});

describe('buildCorsOptions', () => {
  it('allows the configured origins with the methods used by the clients', () => {
    expect(
      buildCorsOptions(configServiceWith('https://admin.night-city.dev'))
    ).toEqual({
      origin: ['https://admin.night-city.dev'],
      methods: [...CORS_METHODS],
      credentials: true,
      maxAge: CORS_MAX_AGE
    });
  });

  it('reflects the request origin when the wildcard is configured', () => {
    expect(buildCorsOptions(configServiceWith('*')).origin).toBe(true);
  });

  it('keeps credentials enabled so the 3000 -> 8525 calls can send headers', () => {
    expect(buildCorsOptions(configServiceWith(undefined)).credentials).toBe(
      true
    );
  });

  it('does not pin Authorization / Content-Type, they are reflected by @fastify/cors', () => {
    expect(buildCorsOptions(configServiceWith(undefined))).not.toHaveProperty(
      'allowedHeaders'
    );
  });
});
