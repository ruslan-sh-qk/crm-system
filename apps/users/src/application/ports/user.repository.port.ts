import { UserModel } from '@domain/user.model';
import { TUserEntity } from '@infrastructure/users.schema';

export abstract class UserRepositoryPort {
  abstract create(user: UserModel): Promise<TUserEntity>;
  abstract updateOne(id: string, user: TUserEntity): Promise<void>;
  abstract getById(id: string): Promise<TUserEntity | undefined>;
  abstract getAll(): Promise<TUserEntity[]>;
  abstract getByEmail(email: string): Promise<TUserEntity | undefined>;
}

export const USER_REPOSITORY_PORT = Symbol(UserRepositoryPort.name);
