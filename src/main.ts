import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import * as compression from 'compression';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: false });
  const config = app.get(ConfigService);

  app.use(helmet());
  app.use(compression());

  app.enableCors({
    origin: config.get<string>('FRONTEND_URL', 'http://localhost:5173'),
    credentials: true,
  });

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // DTO'da yoʻq maydonlarni avtomatik olib tashlaydi
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle("UzbekTour AI - Backend API")
    .setDescription(
      "O'zbekiston boʻylab sayohat qiluvchi turistlar uchun AI-yordamchi platforma. " +
        'Muzey, kafe, mehmonxona va yodgorliklarni topish, koʻp tilli AI gid, ' +
        '3D maketlar, QR-kodlar va joy band qilish.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Auth')
    .addTag('Places')
    .addTag('AI Assistant')
    .addTag('QR Codes')
    .addTag('3D Models')
    .addTag('Events')
    .addTag('Bookings')
    .addTag('Reviews')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = config.get<number>('PORT', 3000);
  await app.listen(port);
  console.log(`🇺🇿 UzbekTour AI backend ishga tushdi: http://localhost:${port}/api/v1`);
  console.log(`📚 Swagger hujjatlari: http://localhost:${port}/api/docs`);
}
bootstrap();
