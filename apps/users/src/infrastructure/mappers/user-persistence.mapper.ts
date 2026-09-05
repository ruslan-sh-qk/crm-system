import { UserModel } from '@domain/user.model';
import { TUserEntity } from '@infrastructure/users.schema';

export class UserPersistenceMapper {
  static toDomain(payload: TUserEntity): UserModel {
    return new UserModel({
      id: payload.id,
      email: payload.email,
      confirmed: payload.confirmed,
      name: payload.name,
      status: payload.status,
      createdAt: payload.createdAt,
      password: payload.password,
    });
  }

  static toEntity(payload: UserModel): TUserEntity {
    return {
      id: payload.id,
      name: payload.name,
      email: payload.email,
      confirmed: payload.confirmed,
      status: payload.status,
      createdAt: payload.createdAt,
      password: payload.password,
    };
  }
}
