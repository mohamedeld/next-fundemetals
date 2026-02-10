import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from './dtos/createUser.dto';

@Injectable()
export class UserServices {
  private users: string[] = ['Ahmed', 'Hassan', 'Ali'];

  findUsers() {
    return this.users;
  }
  findByName(name: string) {
    return this.users?.find((item: string) => item === name);
  }
  createUsers(userData: CreateUserDTO) {
    console.log(userData);
    this.users.push(userData?.name);
  }
}
