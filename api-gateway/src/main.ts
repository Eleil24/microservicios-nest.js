import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './rpc-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Aplicamos el filtro de excepciones de forma global
  app.useGlobalFilters(new AllExceptionsFilter());

  // Escuchamos en 0.0.0.0 para compatibilidad con Docker
  await app.listen(3005, '0.0.0.0');
  console.log('Gateway corriendo en http://localhost:3005');
}
bootstrap();
