import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JoiConfig, TypeOrmConfig } from './config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { C_HTTP_EXCEPTION_FILTER, HttpExceptionFilter } from './common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { AppAuthManagementController } from './sign-manager/auth-management.controller';
import { UCLoginService } from './modules/auth/application/login.uc';
import { TodoModule } from './modules/todo/todo.module';

@Module({
   imports: [
      ConfigModule.forRoot({
         isGlobal: true,
         envFilePath: `${process.cwd()}/envs/${process.env.NODE_ENV}.env`,
         validationSchema: JoiConfig,
      }),
      TypeOrmModule.forRootAsync({
         useClass: TypeOrmConfig,
      }),
      UsersModule,
      AuthModule,
      TodoModule,
   ],
   controllers: [AppController, AppAuthManagementController],
   providers: [
      AppService,
      {
         provide: C_HTTP_EXCEPTION_FILTER,
         useClass: HttpExceptionFilter,
      },
      UCLoginService,
   ],
})
export class AppModule {}
