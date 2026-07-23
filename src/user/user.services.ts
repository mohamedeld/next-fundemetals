import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from './dtos/createUser.dto';
import { v4 as uuidv4 } from 'uuid';
import { UserResponseDto } from './dtos/user-response.dto';
@Injectable()
export class UserServices {
  private users: string[] = ['Ahmed', 'Hassan', 'Ali'];

  findUsers() {
    return this.users;
  }
  findByName(name: string) {
    return this.users?.find((item: string) => item === name);
  }
  createUsers(userData: CreateUserDTO): UserResponseDto {
    console.log(userData);
    this.users.push(userData?.name);
    const newUserId = uuidv4();
    return new UserResponseDto({
      id: newUserId,
      ...userData,
    });
  }
}
