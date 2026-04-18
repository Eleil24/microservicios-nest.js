import { Injectable, NotFoundException } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/task.entity';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TasksService {
  private userClient: ClientProxy;

  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
    private configService: ConfigService,
  ) {
    // Inicializamos el cliente usando variables de entorno
    this.userClient = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [this.configService.get<string>('RABBITMQ_URL') || ''],
        queue: 'users_queue',
        queueOptions: { durable: false },
      },
    });
  }

  async create(createTaskDto: any) {
    const user = await this.userClient
      .send('user.find.by.id', createTaskDto.userId)
      .toPromise();

    if (!user) {
      throw new NotFoundException('¡Error! El usuario no existe en la base de datos de Users');
    }

    const newTask = this.taskRepo.create(createTaskDto);
    return this.taskRepo.save(newTask);
  }

  findAll() {
    return this.taskRepo.find();
  }
}
