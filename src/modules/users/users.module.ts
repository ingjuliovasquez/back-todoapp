import { Global, Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { UserRoleEntity } from './entities/user-role.entity';
import { RoleUserService } from './services/role_user.service';
import { AuthModule } from '../auth/auth.module';

@Global()
@Module({
   imports: [
      TypeOrmModule.forFeature([UserEntity, UserRoleEntity]),
      AuthModule,
   ],
   controllers: [UsersController],
   providers: [UsersService, RoleUserService],
   exports: [UsersService, RoleUserService],
})
export class UsersModule {}
