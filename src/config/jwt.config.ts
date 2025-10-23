import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions, JwtOptionsFactory } from '@nestjs/jwt';

@Injectable()
export class JwtConfig implements JwtOptionsFactory {
   constructor(private readonly configService: ConfigService) {}

   createJwtOptions(): JwtModuleOptions | Promise<JwtModuleOptions> {
      const jwtSecret = this.configService.get<string>('JWT_SECRET', 'secret');
      return {
         global: true,
         secret: jwtSecret,
         signOptions: {
            expiresIn: '24h',
         },
      };
   }
}
