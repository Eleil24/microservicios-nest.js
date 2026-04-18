import { Controller } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) { }

  @MessagePattern('task.create')
  create(body: any) {
    return this.tasksService.create(body);
  }
  @MessagePattern('task.find.all')
  findAll() {
    return this.tasksService.findAll();
  }

}
