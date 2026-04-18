import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @MessagePattern('auth.login')
    login(body: any) {
        return this.authService.login(body.email, body.password);
    }

    @MessagePattern('auth.register')
    register(body: any) {
        return this.authService.register(body);
    }


}
