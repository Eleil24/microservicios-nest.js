import { Controller, Post, Body, Get, Inject, UseGuards, Request } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { AuthGuard } from './auth.guard';

@Controller()
export class AppController {
  constructor(
    @Inject('AUTH_SERVICE') private authClient: ClientProxy,
    @Inject('TASKS_SERVICE') private tasksClient: ClientProxy,
    @Inject('USERS_SERVICE') private usersClient: ClientProxy
  ) { }

  @Post('auth/register')
  register(@Body() body: any) {
    return this.authClient.send('auth.register', body);
  }

  @Post('auth/login')
  login(@Body() body: any) {
    return this.authClient.send('auth.login', body);
  }

  @UseGuards(AuthGuard)
  @Post('tasks')
  createTask(@Body() body: any, @Request() req: any) {
    // Al usar el Guard, el ID del usuario ya viene en el Token
    // payload.sub suele ser el ID del usuario
    const userId = req.user.sub || body.userId;
    return this.tasksClient.send('task.create', { ...body, userId });
  }

  @UseGuards(AuthGuard)
  @Get('tasks')
  getTasks() {
    return this.tasksClient.send('task.find.all', {});
  }

  @UseGuards(AuthGuard)
  @Get('users')
  getUsers() {
    return this.usersClient.send('user.find.all', {});
  }
}
