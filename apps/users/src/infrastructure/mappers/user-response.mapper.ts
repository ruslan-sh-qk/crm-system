import { UserResponseDto } from '@application/dtos/user-response.dto';
import { UserModel } from '@domain/user.model';
import { TUserEntity } from '@infrastructure/users.schema';

export class UserResponseMapper {
  static modelToDTO(model: UserModel): UserResponseDto {
    return {
      id: model.id,
      name: model.name,
      email: model.email,
      confirmed: model.confirmed,
      status: model.status,
    };
  }

  static entityToDTO(model: TUserEntity): UserResponseDto {
    return {
      id: model.id,
      name: model.name,
      email: model.email,
      confirmed: model.confirmed,
      status: model.status,
    };
  }
}
