import { ERole } from 'src/common';
import { QueryRunner } from 'typeorm';
import { IUserRole } from './user.model.interface';

export interface IRoleUserService {
   findRoleByRole(
      role: ERole,
      queryRunner?: QueryRunner,
   ): Promise<IUserRole | null>;
}
