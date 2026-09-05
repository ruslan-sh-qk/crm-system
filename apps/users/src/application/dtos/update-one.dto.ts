import { TUserStatus, UserStatus } from '@domain/user.model';
import { IsEmail, IsEnum, IsString } from 'class-validator';

export class UpdateOneDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  name: string;

  @IsString()
  @IsEnum(UserStatus)
  status: TUserStatus;
}
