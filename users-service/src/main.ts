import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL], // Lee la URL desde Docker
      queue: 'users_queue', // Nombre del buzón
      queueOptions: {
        durable: false // Si se apaga Rabbit, los mensajes no guardados se borran
      },
    },
  });
  await app.listen();
  console.log('Users Microservice escuchando en RabbitMQ (users_queue)');
}
bootstrap();
