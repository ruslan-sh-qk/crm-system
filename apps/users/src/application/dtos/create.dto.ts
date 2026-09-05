import { IsEmail, IsString } from 'class-validator';

export class CreateDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  name: string;

  @IsString()
  password: string;
}
