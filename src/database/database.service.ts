import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool, QueryResult, QueryResultRow } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private pool: Pool;

  constructor(private configService: ConfigService) {
    this.pool = new Pool({
      //   user: this.configService.get<string>('database.user'),
      //   host: this.configService.get<string>('database.host'),
      //   database: this.configService.get<string>('database.name'),
      //   password: this.configService.get<string>('database.password'),
      //   port: this.configService.get<number>('database.port'),
      connectionString: this.configService.get<string>('databaseURL'),
    });
  }

  async query<T extends QueryResultRow = any>(
    text: string,
    params?: any[],
  ): Promise<QueryResult<T>> {
    return this.pool.query<T>(text, params);
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
