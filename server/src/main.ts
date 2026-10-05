import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { apiCompression } from './common/compression';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(apiCompression());
  app.use(cookieParser());
  app.enableCors({
    // CLIENT_URL may list several origins separated by commas.
    origin: (process.env.CLIENT_URL ?? 'http://localhost:5173')
      .split(',')
      .map((url) => url.trim().replace(/\/$/, '')),
    credentials: true,
  });
  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('BigWigsHRM API')
    .setDescription('REST API documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
