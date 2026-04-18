import { Injectable } from '@nestjs/common';
import { ClientProxyFactory, Transport, ClientProxy, RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    private client: ClientProxy;

    constructor(
        private jwtService: JwtService,
        private configService: ConfigService
    ) {
        // Inicializamos el cliente usando las variables de entorno
        this.client = ClientProxyFactory.create({
            transport: Transport.RMQ,
            options: {
                urls: [this.configService.get<string>('RABBITMQ_URL') || ''],
                queue: 'users_queue',
                queueOptions: { durable: false },
            },
        });
    }

    async login(email: string, password: string) {

        if (!password) {
            throw new RpcException({ message: 'La contraseña no puede estar vacía', status: 400 });
        }

        if (!email) {
            throw new RpcException({ message: 'El correo no puede estar vacío', status: 400 });
        }

        console.log('--- LOGIN: Enviando a Users Service ---', email, password);
        const user = await this.client
            .send('user.find.by.email', { email })
            .toPromise();

        console.log('--- LOGIN: Respuesta de Users Service:', user);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new RpcException({ message: 'Credenciales inválidas', status: 401 });
        }

        const payload = { email: user.email, sub: user.id };
        const token = this.jwtService.sign(payload);

        return {
            user: { id: user.id, email: user.email },
            accessToken: token,
            message: 'Login correcto'
        };
    }

    async register(userData: any) {
        return this.client.send('user.create', userData).toPromise();
    }
}
