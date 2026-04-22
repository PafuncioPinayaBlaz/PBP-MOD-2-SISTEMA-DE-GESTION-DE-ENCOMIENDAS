import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig = (): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'g5e1',
  password: process.env.DB_PASSWORD || '123',
  database: process.env.DB_NAME || 'sisencbd5',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: false,
});
