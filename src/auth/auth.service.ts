import bcrypt from 'bcrypt';

import { ConflictException, Injectable } from '@nestjs/common';

import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from 'src/users/interfaces/user-role.enum';
import { IUser } from 'src/users/interfaces/user-interface';

@Injectable()
export class AuthService {
  private salt = 10;
  constructor(private readonly userService: UsersService) {}

  async register(data: RegisterDto) {
    const hashedPassword = await bcrypt.hash(data.password, this.salt);

    const user = await this.userService.create({
      email: data.email,
      name: data.name,
      password: hashedPassword,
      role: Role.USER,
    });

    return user;
  }

  async login(data: LoginDto): Promise<IUser> {
    const user = await this.userService.findByEmailWithPassword(data.email);

    if (!user) {
      throw new ConflictException('Invalid Credentials');
    }

    const isPasswordMatch = await bcrypt.compare(data.password, user.password);

    if (!isPasswordMatch) {
      throw new ConflictException('Invalid Credentials');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };
  }
}
