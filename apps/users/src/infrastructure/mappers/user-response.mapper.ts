import { UserResponseDto } from '@application/dtos/user-response.dto';
import { UserModel } from '@domain/user.model';

export class UserResponseMapper {
  static toDTO(model: UserModel): UserResponseDto {
    return {
      id: model.id,
      name: model.name,
      email: model.email,
      confirmed: model.confirmed,
      status: model.status,
    };
  }
}
