import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from '../dto/create-user-dto';

@Injectable()
export class UsersService {
    private users = []

    create(createUserDto: CreateUserDTO){
        const newUser = {
            id:Date.now(),
            ...createUserDto
        }
        this.users.push()
        return newUser

    }
    findAll(){
        return this.users
    }
}
