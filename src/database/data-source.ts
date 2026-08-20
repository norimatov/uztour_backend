import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
dotenv.config();

/**
 * ts-node orqali seed skripti ishlatadigan mustaqil DataSource
 * (Nest DI kontekstisiz, tezroq va soddaroq ishlaydi).
 */
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'uzbektour',
  password: process.env.DB_PASSWORD || 'change_me',
  database: process.env.DB_DATABASE || 'uzbektour_db',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: true,
  logging: false,
});
