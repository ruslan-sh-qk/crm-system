import { TCreateUser, UserModelProps } from '@domain/user.types';

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export class UserModel {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly confirmed: boolean;
  readonly password: string;
  readonly status: keyof typeof UserStatus;
  readonly createdAt: Date;

  private constructor(props: UserModelProps) {
    Object.assign(this, props);
  }

  static create(payload: TCreateUser): UserModel {
    const { name, email, status, password, confirmed } = payload;

    return new UserModel({
      id: crypto.randomUUID(),
      name,
      email,
      status,
      password,
      confirmed,
    });
  }
}
