import { JwtPayload } from 'jsonwebtoken';
import { Role } from 'src/users/interfaces/user-role.enum';

export interface AccesssTokenPayload extends JwtPayload {
  email: string;
  role: Role;
}
