import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { Repository } from "typeorm";


@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
    ) { }

    async create(data: Partial<User>) {
        const existing = await this.usersRepository.findOne({ where: { phoneNumber: data?.phoneNumber } });

        if (existing) throw new ConflictException();

        const user = await this.usersRepository.create(data);

        return this.usersRepository.save(user);

    }

    async findByPhoneNumber(phoneNumber: string) {
        return this.usersRepository.findOne({
            where: {
                phoneNumber
            }
        });
    }

    async findById(id: number) {
        return this.usersRepository.findOne({
            where: { id }
        });
    }

}