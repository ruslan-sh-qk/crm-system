import { TCreateUserProps, TUserModelProps, TUserModelPublic } from '@domain/user.types';
import { BadRequestException } from '@nestjs/common';

export const UserStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type TUserStatus = (typeof UserStatus)[keyof typeof UserStatus];

export class UserModel {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly confirmed: boolean;
  readonly createdAt: Date;
  readonly password: string;

  public status: TUserStatus;

  constructor(props: TUserModelProps) {
    Object.assign(this, props);
  }

  static create(payload: TCreateUserProps): UserModel {
    const { name, email, password } = payload;

    return new UserModel({
      id: crypto.randomUUID(),
      name,
      email,
      status: UserStatus.INACTIVE,
      password,
      confirmed: false,
      createdAt: new Date(),
    });
  }

  toPublic(): TUserModelPublic {
    const { password, ...rest } = this;
    return rest;
  }

  public updateStatus(status: TUserStatus): void {
    if (this.status === UserStatus.INACTIVE) {
      this.status = status;
    } else {
      throw new BadRequestException(`Current status is not supported`);
    }
  }
}
