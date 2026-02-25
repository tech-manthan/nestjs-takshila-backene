import { ConflictException, Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { CreateUser } from './interfaces/create-user.interface';
import { Role } from './interfaces/user-role.enum';
import { IUser, IUserWithPassword } from './interfaces/user-interface';
import { DatabaseError } from 'pg';

@Injectable()
export class UsersService {
  constructor(private databaseService: DatabaseService) {}

  async create(data: CreateUser) {
    try {
      const result = await this.databaseService.query<IUser>(
        `INSERT INTO users(name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at, updated_at;`,
        [
          data.name,
          data.email,
          data.password,
          data.role ? data.role : Role.USER,
        ],
      );

      return result.rows[0];
    } catch (error: any) {
      if (error instanceof DatabaseError && error.code === '23505') {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }

  async findByEmailWithPassword(
    email: string,
  ): Promise<IUserWithPassword | null> {
    const result = await this.databaseService.query<IUserWithPassword>(
      `SELECT id, name, email, role, password, created_at, updated_at FROM users WHERE email = $1`,
      [email],
    );

    const user = result.rows[0];

    if (!user) {
      return null;
    }

    return user;
  }
}
