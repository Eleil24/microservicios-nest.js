import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private repo: Repository<User>,
    ) { }

    async create(data: any) {
        const salt = await bcrypt.genSalt();
        data.password = await bcrypt.hash(data.password, salt);
        return this.repo.save(this.repo.create(data));
    }

    async findByEmail(email: string) {
        return this.repo.findOne({ where: { email } });
    }

    async findOne(id: number) {
        return this.repo.findOne({ where: { id } });
    }

    async findAll() {
        return this.repo.find();
    }
}
