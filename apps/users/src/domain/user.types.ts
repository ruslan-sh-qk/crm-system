import { TUserStatus } from '@domain/user.model';

export type TUserModelProps = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  confirmed: boolean;
  status: TUserStatus;
};

export type TUserModelPublic = Omit<TUserModelProps, 'password'>;

export type TCreateUserProps = Omit<TUserModelProps, 'id' | 'status' | 'confirmed' | 'createdAt'>;
