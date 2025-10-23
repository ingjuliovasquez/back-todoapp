import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
   const app = await NestFactory.create<NestExpressApplication>(AppModule);
   const configService = app.get(ConfigService);
   const logger = new Logger('main');
   app.setGlobalPrefix('v1');
   app.useGlobalPipes(
      new ValidationPipe({
         whitelist: true,
         forbidNonWhitelisted: true,
         transform: true,
         transformOptions: {
            enableImplicitConversion: true,
         },
      }),
   );

   app.enableCors({});

   const PORT = configService.get<number>('PORT', 3000);
   await app.listen(PORT);

   logger.log(`MODE: ${process.env.NODE_ENV?.toUpperCase()}`);
   logger.log(`APP RUNING ON PORT ${PORT}`);
}
bootstrap();
