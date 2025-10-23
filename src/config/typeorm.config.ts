import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';

@Injectable()
export class TypeOrmConfig implements TypeOrmOptionsFactory {
   constructor(private configService: ConfigService) {}

   createTypeOrmOptions():
      | Promise<TypeOrmModuleOptions>
      | TypeOrmModuleOptions {
      const host: string = this.configService.get<string>(
         'MYSQL_HOST',
         'ac_mysql',
      );
      const port: number = +this.configService.get<number>(
         'MYSQL_CONTAINER_PORT',
         3306,
      );
      const username: string = this.configService.get<string>(
         'MYSQL_USER',
         'user',
      );
      const password: string = this.configService.get<string>(
         'MYSQL_PASSWORD',
         '',
      );
      const database: string = this.configService.get<string>(
         'MYSQL_DATABASE',
         'ac_dev',
      );
      const synchronize: string = this.configService.get<string>(
         'TYPEORM_SYNCHRONIZE',
         'false',
      );
      const migrationsRun: string = this.configService.get<string>(
         'TYPEORM_MIGRATIONS',
         'false',
      );
      const logging: string = this.configService.get<string>(
         'TYPEORM_LOGS',
         'false',
      );
      return {
         type: 'mysql',
         host,
         port,
         username,
         password,
         database,
         entities: [__dirname + '/../{modules,common}/**/*.entity{.ts,.js}'],
         migrations: [__dirname + '/../migrations/*{.ts,.js}'],
         synchronize: synchronize === 'true',
         migrationsRun: migrationsRun === 'true',
         logging: logging === 'true',
      };
   }
}
