import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateUserDTO } from './dtos/createUser.dto';
import { UserServices } from './user.services';
@Controller('users')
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
  @HttpCode(HttpStatus.CREATED)
  createUser(
    @Body(new ValidationPipe({ groups: ['create'] })) userData: CreateUserDTO,
  ): string {
    this.userService.createUsers(userData);
    return 'Created User';
  }
}
