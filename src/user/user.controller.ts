import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  SetMetadata,
  UseInterceptors,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import type { UserEntity } from './user.entity';

import { CreateUserDTO } from './dtos/createUser.dto';
import { UserServices } from './user.services';
import { UserResponseDto } from './dtos/user-response.dto';

@Controller('users')
// @UseInterceptors(ClassSerializerInterceptor)
@UsePipes(ValidationPipe)
export class UserController {
  constructor(private readonly userService: UserServices) {}
  @Get()
  finalAll(): string[] {
    return this.userService.findUsers();
  }
  @Get(':name')
  findOne(@Param('name', ParseIntPipe) name: string) {
    return this.userService.findByName(name);
  }
  @Post()
  @SetMetadata('roles', ['admin', 'user'])
  @HttpCode(HttpStatus.CREATED)
  createUser(
    @Body(new ValidationPipe({ groups: ['create'] })) userData: CreateUserDTO,
  ): UserResponseDto {
    const user = this.userService.createUsers(userData);
    return new UserResponseDto(user);
  }
}
