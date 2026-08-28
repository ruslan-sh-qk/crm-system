import { TUserStatus } from '@domain/user.model';

export type UserModelProps = {
  id: string;
  name: string;
  email: string;
  password: string;
  confirmed: boolean;
  status: TUserStatus;
};

export type TCreateUser = Omit<UserModelProps, 'id'>;
