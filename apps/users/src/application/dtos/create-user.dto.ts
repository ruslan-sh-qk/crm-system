import { UserStatus } from '@domain/user.model';
import { IsBoolean, IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsBoolean()
  confirmed: boolean;

  @IsString()
  name: string;

  @IsString()
  status: UserStatus;

  @IsString()
  password: string;
}
