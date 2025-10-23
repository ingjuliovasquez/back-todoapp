import {
   CanActivate,
   ExecutionContext,
   ForbiddenException,
   Injectable,
   Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ERole } from '../enums';
import { IUser } from 'src/modules/users/types/interfaces/user.model.interface';

@Injectable()
export class RoleUserGuard implements CanActivate {
   private logger = new Logger('role-guard');
   constructor(private readonly reflector: Reflector) {}

   canActivate(context: ExecutionContext): boolean {
      const requiredRoles = this.reflector.get<ERole[]>(
         'roles',
         context.getHandler(),
      );

      if (requiredRoles.length === 0) {
         return true;
      }

      const req = context.switchToHttp().getRequest();
      const user: IUser = req.user;

      const hasValidRoles = user.userRole.some((ur) =>
         requiredRoles.includes(ur.role),
      );

      if (!hasValidRoles) {
         this.logger.error('Roles incorrectos.');
         throw new ForbiddenException(
            'No tienes permiso para acceder a esta ruta.',
         );
      }

      return true;
   }
}
