import {
   HttpStatus,
   Injectable,
   Logger,
   UnauthorizedException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { IPayloadTokenLogin, ISuccessResponse } from 'src/common';
import { LoginDto } from '../dtos/login.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import {
   IResponseLogin,
   IUCLogin,
} from '../types/interfaces/auth.app.interface';
import { UsersService } from 'src/modules/users/users.service';

@Injectable()
export class UCLoginService implements IUCLogin {
   private logger = new Logger('uc-login');
   constructor(
      private readonly dataSource: DataSource,
      private readonly jwtService: JwtService,
      private readonly configService: ConfigService,
      private readonly usersService: UsersService,
   ) {}

   async execute(
      loginDto: LoginDto,
   ): Promise<ISuccessResponse<IResponseLogin>> {
      const { email, password } = loginDto;
      const queryRunner = this.dataSource.createQueryRunner();
      try {
         await queryRunner.connect();
         await queryRunner.startTransaction();

         const credentials = await this.usersService.findUserByEmail(email);

         if (!credentials) {
            throw new UnauthorizedException(
               'Correo y/o contraseña incorrectos',
            );
         }

         const isMatch = await bcrypt.compare(
            password,
            credentials.auth.password,
         );

         if (!isMatch)
            throw new UnauthorizedException(
               'Correo y/o contraseña incorrectos.',
            );

         const payloadTokenLogin: IPayloadTokenLogin = {
            userId: +credentials.id,
            email: credentials.email,
            role: credentials.userRole[0].role,
         };

         const token = await this.jwtService.signAsync(payloadTokenLogin);

         await queryRunner.commitTransaction();
         return {
            statusCode: HttpStatus.OK,
            message: `Bienvenido/a ${credentials.name}`,
            data: {
               token,
            },
         };
      } catch (error) {
         this.logger.error('Hubo un error al iniciar sesión.');
         await queryRunner.rollbackTransaction();
         throw error;
      } finally {
         await queryRunner.release();
      }
   }
}
