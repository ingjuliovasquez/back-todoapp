import { Global, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { JwtConfig } from 'src/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthEntity } from './entities/auth.entity';
import { UCLoginService } from './application/login.uc';
import { JwtStrategy } from './strategies/jwt.strategy';
import { PassportModule } from '@nestjs/passport';

@Global()
@Module({
   imports: [
      TypeOrmModule.forFeature([AuthEntity]),
      JwtModule.registerAsync({
         useClass: JwtConfig,
      }),
      PassportModule.register({ defaultStrategy: 'jwt' }),
   ],
   controllers: [AuthController],
   providers: [AuthService, JwtStrategy, UCLoginService],
   exports: [JwtModule, AuthService, JwtStrategy],
})
export class AuthModule {}
