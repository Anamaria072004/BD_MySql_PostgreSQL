import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

@Global()
@Module({
  imports: [
    // MySQL
    TypeOrmModule.forRootAsync({
      name: 'mysqlConnection',
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const mysql = configService.get('mysql');
        return {
          type: 'mysql',
          host: mysql.host,
          port: mysql.port,
          username: mysql.username,
          password: mysql.password,
          database: mysql.database,
          synchronize: true,
          autoLoadEntities: true,
        };
      },
    }),

    // Postgres
    TypeOrmModule.forRootAsync({
      name: 'postgresConnection',
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const postgres = configService.get('postgres');
        return {
          type: 'postgres',
          host: postgres.host,
          port: postgres.port,
          username: postgres.username,
          password: postgres.password,
          database: postgres.database,
          synchronize: true,
          autoLoadEntities: true,
        };
      },
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}