import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cookieParser from 'cookie-parser';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Active cookie-parser pour lire les cookies dans les requêtes
  app.use(cookieParser());

  // Important : activer CORS pour que le frontend puisse envoyer les cookies
  app.enableCors({
    origin: 'http://localhost:3001', // 🔁 mets ici l'URL de ton frontend
    credentials: true, // 🔐 autorise l’envoi de cookies
  });

  await app.listen(3000); // ou ton port habituel
}
bootstrap();
