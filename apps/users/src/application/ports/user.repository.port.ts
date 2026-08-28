import { UserModel } from '@domain/user.model';

export abstract class UserRepositoryPort {
  abstract create(user: UserModel): Promise<UserModel>;
  abstract getById(id: string): Promise<UserModel | undefined>;
  abstract getByEmail(email: string): Promise<UserModel | undefined>;
}

export const USER_REPOSITORY_PORT = Symbol(UserRepositoryPort.name);
