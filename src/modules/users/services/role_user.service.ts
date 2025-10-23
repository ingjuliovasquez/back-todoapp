import { Injectable, Logger } from '@nestjs/common';
import { DataSource, QueryRunner, Repository } from 'typeorm';
import { UserRoleEntity } from '../entities/user-role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ERole } from 'src/common';
import { IUserRole } from '../types/interfaces/user.model.interface';
import { IRoleUserService } from '../types/interfaces/user.services.interface';
@Injectable()
export class RoleUserService implements IRoleUserService {
   private logger = new Logger('role-user-service');

   constructor(
      private readonly dataSource: DataSource,
      @InjectRepository(UserRoleEntity)
      private readonly userRoleRepository: Repository<UserRoleEntity>,
   ) {}

   async findRoleByRole(
      role: ERole,
      queryRunner?: QueryRunner,
   ): Promise<IUserRole | null> {
      const manager = queryRunner?.manager || this.userRoleRepository.manager;

      return await manager.findOne(UserRoleEntity, {
         select: {
            id: true,
            role: true,
            user: true,
         },
         where: {
            role,
            audIsActive: true,
         },
      });
   }
}
