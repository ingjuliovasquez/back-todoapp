import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ERole } from 'src/common';
import { RoleUserGuard } from 'src/common/guards/role-user.guard';

export const AuthDecorator = (...roles: ERole[]) => {
   return applyDecorators(
      SetMetadata('roles', roles),
      UseGuards(AuthGuard('jwt'), RoleUserGuard),
   );
};
