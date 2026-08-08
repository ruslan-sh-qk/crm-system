import { UserModel } from '@domain/user.model';

export abstract class UserRepositoryPort {
  abstract create(user: UserModel): Promise<UserModel>;
  abstract getOne(id: string): Promise<UserModel>;
}

export const USER_REPOSITORY_PORT = Symbol(UserRepositoryPort.name);
