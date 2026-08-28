import { TUserStatus } from '@domain/user.model';
import { IsBoolean, IsEmail, IsString, IsUUID } from 'class-validator';

export class UserResponseDto {
  @IsUUID()
  id: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsBoolean()
  confirmed: boolean;

  @IsString()
  name: string;

  @IsString()
  status: TUserStatus;
}
