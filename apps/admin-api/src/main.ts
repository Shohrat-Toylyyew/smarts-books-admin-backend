import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication
} from '@nestjs/platform-fastify';
import fastifyRateLimit from '@fastify/rate-limit';
import fastifyMultipart from '@fastify/multipart';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { buildCorsOptions, resolveCorsOrigins } from '@app/common/cors.js';
import { FastifyPluginErrorFilter } from '@app/common/filters/fastify-plugin-error.filter.js';
import { AppModule } from './app.module.js';
import { join } from 'path';

// Helper type to match NestJS Fastify register parameter requirements precisely
type FastifyPluginRegistration = Parameters<NestFastifyApplication['register']>;

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ trustProxy: true })
  );

  const configService = app.get(ConfigService);

  app.setGlobalPrefix(configService.get<string>('GLOBAL_PREFIX') ?? '');

  app.enableCors(buildCorsOptions(configService));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    })
  );

  app.useGlobalFilters(new FastifyPluginErrorFilter(app.getHttpAdapter()));

  app.enableShutdownHooks();

  // Register rateLimit matching app.register's exact plugin type parameter
  await app.register(
    fastifyRateLimit as unknown as FastifyPluginRegistration[0],
    {
      global: true,
      max: configService.get<number>('RATE_LIMIT_MAX', 150),
      timeWindow: configService.get<string>('RATE_LIMIT_WINDOW', '1 minute')
    }
  );

  // Register multipart matching app.register's exact plugin type parameter
  await app.register(
    fastifyMultipart as unknown as FastifyPluginRegistration[0],
    {
      limits: {
        fileSize: 100 * 1024 * 1024
      }
    }
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('SMARTS Books Admin API')
    .setDescription('REST API of the SMARTS Books Admin backend')
    .setVersion('1.0.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'access-token'
    )
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document, {
    jsonDocumentUrl: 'docs/json',
    swaggerOptions: { persistAuthorization: true }
  });

  const staticPlugin = await import('@fastify/static');
  await app.register(
    staticPlugin.default as unknown as FastifyPluginRegistration[0],
    {
      root: join(process.cwd(), 'uploads'),
      prefix: '/uploads/'
    }
  );

  const port = Number(configService.get<string>('ADMIN_PORT') ?? 8840);
  const host = configService.get<string>('HOST') ?? '0.0.0.0';
  await app.listen({ port, host });
  const url = await app.getUrl();

  Logger.log(`Application is running on ${url}`, 'Bootstrap');
  Logger.log(`Swagger UI is available on ${url}/docs`, 'Bootstrap');
  Logger.log(
    `CORS origins: ${resolveCorsOrigins(configService).join(', ')}`,
    'Bootstrap'
  );
}

await bootstrap();
