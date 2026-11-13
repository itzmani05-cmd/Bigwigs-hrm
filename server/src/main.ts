import './instrument';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { apiCompression } from './common/compression';
import { requestLogger } from './common/request-logger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Render sits behind a proxy; trust its X-Forwarded-For so rate limiting
  // keys on the real client IP instead of the proxy's.
  app.set('trust proxy', 1);

  // A project's shared sheet is saved as one JSON snapshot, which can run to a few MB.
  app.useBodyParser('json', { limit: '10mb' });

  app.use(requestLogger);
  app.use(helmet());
  app.use(apiCompression());
  app.use(cookieParser());
  app.enableCors({
    // CLIENT_URL may list several origins separated by commas.
    origin: (process.env.CLIENT_URL ?? 'http://localhost:5173')
      .split(',')
      .map((url) => url.trim().replace(/\/$/, '')),
    credentials: true,
    exposedHeaders: ['X-Request-Id'],
  });
  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Keep the API map private in production.
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('BigWigsHRM API')
      .setDescription('REST API documentation')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
  }

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
