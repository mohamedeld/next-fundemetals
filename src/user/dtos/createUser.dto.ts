import { IsEmail, IsString, Length } from 'class-validator';

export class CreateUserDTO {
  @IsString()
  @Length(3, 20, { groups: ['create'] })
  @Length(4, 24, { groups: ['update'] })
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  country: string;
  @IsString()
  password: string;
}
