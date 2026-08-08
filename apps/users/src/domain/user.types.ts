import { UserStatus } from '@domain/user.model';

export type UserModelProps = {
  id: string;
  name: string;
  email: string;
  password: string;
  confirmed: boolean;
  status: UserStatus;
};

export type TCreateUser = Omit<UserModelProps, 'id'>;
