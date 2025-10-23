import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { IPayloadTokenLogin } from 'src/common';
import { IUser } from 'src/modules/users/types/interfaces/user.model.interface';
import { UsersService } from 'src/modules/users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
   private logger = new Logger('jwt-strategy');
   constructor(
      configService: ConfigService,
      private readonly userService: UsersService,
   ) {
      super({
         jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
         secretOrKey: configService.get<string>('JWT_SECRET', 'secret'),
      });
   }

   async validate(payload: IPayloadTokenLogin): Promise<IUser> {
      try {
         const user = await this.userService.findUserRole(payload.userId);
         if (!user) {
            this.logger.error('No se encontro información del usuario.');
            throw new UnauthorizedException('Token invalido.');
         }
         return user;
      } catch (_) {
         throw new UnauthorizedException('Token invalido.');
      }
   }
}
