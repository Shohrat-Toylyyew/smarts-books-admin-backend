import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication
} from '@nestjs/platform-fastify';
import rateLimit from '@fastify/rate-limit';
import multipart from '@fastify/multipart';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { buildCorsOptions, resolveCorsOrigins } from './common/cors.js';
import { FastifyPluginErrorFilter } from './filters/fastify-plugin-error.filter.js';
import { AppModule } from './app.module.js';
import { join } from 'path';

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
  // Needs the HTTP adapter, which is available once the application is created.
  app.useGlobalFilters(new FastifyPluginErrorFilter(app.getHttpAdapter()));

  app.enableShutdownHooks();

  await app.register(rateLimit, {
    global: true,
    max: configService.get<number>('RATE_LIMIT_MAX', 20),
    timeWindow: configService.get<string>('RATE_LIMIT_WINDOW', '1 minute')
  });

  await app.register(multipart, {
    limits: {
      fileSize: 100 * 1024 * 1024
    }
  });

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

  app.register(import('@fastify/static'), {
    root: join(__dirname, '..', 'uploads'),
    prefix: '/uploads/' // URL prefix e.g., http://localhost:3000/uploads/images/...
  });

  const port = Number(configService.get<string>('PORT') ?? 3000);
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
