import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @MessagePattern('user.create')
    async create(data: any) {
        return this.usersService.create(data);
    }

    @MessagePattern('user.find.by.email')
    async findByEmail(data: any) {
        // A veces llega como objeto { email: '...' } y a veces como string
        const email = typeof data === 'string' ? data : data.email;

        console.log('--- USERS: Petición recibida para email:', email);

        const user = await this.usersService.findByEmail(email);
        console.log('--- USERS: ¿Usuario encontrado?:', user ? 'SÍ' : 'NO');

        return user;
    }

    @MessagePattern('user.find.by.id')
    async findOne(id: number) {
        console.log('--- USERS: Petición recibida para ID:', id);
        const user = await this.usersService.findOne(id);
        console.log('--- USERS: ¿Usuario encontrado?:', user ? 'SÍ' : 'NO');
        return user;
    }

    @MessagePattern('user.find.all')
    async findAll() {
        return this.usersService.findAll();
    }
}
