import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication
} from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { join } from 'path';

type FastifyPluginRegistration = Parameters<NestFastifyApplication['register']>;

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ trustProxy: true })
  );

  const configService = app.get(ConfigService);

  app.setGlobalPrefix(configService.get<string>('GLOBAL_PREFIX_ADMIN') ?? '');

  app.enableCors({
    origin: true,
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
    maxAge: 86_400
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    })
  );

  app.enableShutdownHooks();

  const swaggerConfig = new DocumentBuilder()
    .setTitle('SMARTS Books Client API')
    .setDescription('Public client-facing REST API for SMARTS Books')
    .setVersion('1.0.0')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  const port = Number(configService.get<string>('CLIENT_PORT') ?? 8839);
  const host = configService.get<string>('HOST') ?? '0.0.0.0';
  await app.listen({ port, host });
  const url = await app.getUrl();

  Logger.log(`Client API is running on ${url}`, 'Bootstrap');
  Logger.log(`Swagger UI is available on ${url}/docs`, 'Bootstrap');
}

await bootstrap();
