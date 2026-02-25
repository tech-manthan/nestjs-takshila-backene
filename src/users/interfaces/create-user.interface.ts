import { Role } from './user-role.enum';

export interface CreateUser {
  name: string;
  email: string;
  password: string;
  role?: Role;
}
