import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL],
      queue: 'tasks_queue', // Nombre del buzón para Tasks
      queueOptions: {
        durable: false
      },
    },
  });
  await app.listen();
  console.log('Tasks Microservice escuchando en RabbitMQ (tasks_queue)');
}
bootstrap();
