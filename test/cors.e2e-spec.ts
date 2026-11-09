import rateLimit from '@fastify/rate-limit';
import { ConfigService } from '@nestjs/config';
import {
  FastifyAdapter,
  NestFastifyApplication
} from '@nestjs/platform-fastify';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { buildCorsOptions } from '../src/common/cors.js';
import { AppModule } from '../src/app.module.js';

const ALLOWED_ORIGIN = 'http://localhost:3000';
const SIGN_IN_PATH = '/admin/auth/sign-in';

/** Minimal `ConfigService`: the CORS origins are pinned for the test. */
const configService = {
  get: (key: string) => (key === 'CORS_ORIGINS' ? ALLOWED_ORIGIN : undefined)
} as unknown as ConfigService;

/**
 * Mirrors the CORS + rate-limit wiring of `src/main.ts` (CORS first, then the
 * global rate limiter).
 */
async function createApp(rateLimitMax = 100): Promise<NestFastifyApplication> {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [AppModule]
  }).compile();

  const app = moduleFixture.createNestApplication<NestFastifyApplication>(
    new FastifyAdapter()
  );

  app.enableCors(buildCorsOptions(configService));

  await app.register(rateLimit as any, {
    global: true,
    max: rateLimitMax,
    timeWindow: '1 minute'
  });

  // Fastify must finish booting before supertest can talk to it.
  await app.init();
  await app.getHttpAdapter().getInstance().ready();

  return app;
}

function preflight(
  app: NestFastifyApplication,
  origin: string,
  headers = 'content-type'
) {
  return request(app.getHttpServer())
    .options(SIGN_IN_PATH)
    .set('Origin', origin)
    .set('Access-Control-Request-Method', 'POST')
    .set('Access-Control-Request-Headers', headers);
}

describe('CORS (e2e)', () => {
  let app: NestFastifyApplication;

  afterEach(async () => {
    await app?.close();
  });

  it('answers the preflight of /admin/auth/sign-in for the frontend origin', async () => {
    app = await createApp();

    const response = await preflight(app, ALLOWED_ORIGIN).expect(204);

    expect(response.headers['access-control-allow-origin']).toBe(
      ALLOWED_ORIGIN
    );
    expect(response.headers['access-control-allow-credentials']).toBe('true');
    expect(response.headers['access-control-allow-headers']).toBe(
      'content-type'
    );
    expect(response.headers['access-control-allow-methods']).toContain('POST');
  });

  it('reflects the Authorization header requested by the admin panel', async () => {
    app = await createApp();

    const response = await preflight(
      app,
      ALLOWED_ORIGIN,
      'authorization,content-type'
    ).expect(204);

    expect(response.headers['access-control-allow-headers']).toBe(
      'authorization,content-type'
    );
  });

  it('omits Access-Control-Allow-Origin for an origin that is not allowed', async () => {
    app = await createApp();

    const response = await preflight(app, 'http://evil.example').expect(204);

    expect(response.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('adds the CORS headers to real responses as well', async () => {
    app = await createApp();

    const response = await request(app.getHttpServer())
      .get('/admin/get-all-users')
      .set('Origin', ALLOWED_ORIGIN)
      .expect(401);

    expect(response.headers['access-control-allow-origin']).toBe(
      ALLOWED_ORIGIN
    );
  });

  it('does not spend the rate-limit budget on preflight requests', async () => {
    app = await createApp(1);

    // With `max: 1` a counted request would already be rejected; the preflights
    // must still be answered because @fastify/cors runs before the limiter.
    for (let i = 0; i < 3; i += 1) {
      await preflight(app, ALLOWED_ORIGIN).expect(204);
    }
  });
});
