import {
   ConflictException,
   HttpStatus,
   Injectable,
   Logger,
   NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { DataSource, QueryRunner, Repository } from 'typeorm';
import { UserDto } from './dtos/user.dto';

import { UserRoleEntity } from './entities/user-role.entity';
import { ERole, ISuccessResponse } from 'src/common';
import { IUser } from './types/interfaces/user.model.interface';
import { AuthEntity } from '../auth/entities/auth.entity';
import { RegisterUserDto } from './dtos/register-user.dto';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class UsersService {
   private logger = new Logger('user-service');
   constructor(
      private readonly dataSource: DataSource,
      @InjectRepository(UserEntity)
      private readonly userRepository: Repository<UserEntity>,
      @InjectRepository(UserRoleEntity)
      private readonly userRoleRepository: Repository<UserRoleEntity>,
      private readonly authService: AuthService,
   ) {}

   async register(
      registerUserDto: RegisterUserDto,
   ): Promise<ISuccessResponse<void>> {
      const queryRunner = this.dataSource.createQueryRunner();
      await queryRunner.connect();
      await queryRunner.startTransaction();

      try {
         const { password, email } = registerUserDto;

         const existsEmail = await this.findUserByEmail(email, queryRunner);

         if (existsEmail) {
            this.logger.error(`El email ${email} ya está registrado.`);
            throw new ConflictException(
               `El email ${email} ya está registrado.`,
            );
         }

         const user = queryRunner.manager.create(UserEntity, registerUserDto);
         const savedUser = await queryRunner.manager.save(UserEntity, user);

         const userRole = queryRunner.manager.create(UserRoleEntity, {
            role: ERole.USER,
            user: savedUser,
         });
         await queryRunner.manager.save(UserRoleEntity, userRole);

         await this.authService.register(password, savedUser, queryRunner);

         await queryRunner.commitTransaction();

         return {
            message: 'Usuario registrado correctamente',
            statusCode: HttpStatus.CREATED,
         };
      } catch (error) {
         this.logger.error('Error al registrar el usuario:', error);
         await queryRunner.rollbackTransaction();
         throw error;
      } finally {
         await queryRunner.release();
      }
   }

   async findUserById(
      userId: number,
      queryRunner?: QueryRunner,
   ): Promise<IUser | null> {
      const manager = queryRunner?.manager || this.userRepository.manager;

      return await manager
         .createQueryBuilder(UserEntity, 'u')
         .select(['u.id', 'u.name', 'u.email'])
         .where('u.id = :userId AND u.audIsActive = 1', { userId })
         .getOne();
   }

   async findUserByEmail(
      email: string,
      queryRunner?: QueryRunner,
   ): Promise<IUser | null> {
      const manager = queryRunner?.manager || this.userRepository.manager;

      return await manager
         .createQueryBuilder(UserEntity, 'u')
         .select(['u.id', 'u.name', 'u.email'])
         .leftJoinAndSelect('u.auth', 'auth')
         .leftJoinAndSelect('u.userRole', 'role')
         .where('u.email = :email AND u.audIsActive = 1', { email })
         .getOne();
   }

   async findUserRole(userId: number, queryRunner?: QueryRunner) {
      const manager = queryRunner?.manager || this.userRepository.manager;

      return await manager
         .createQueryBuilder(UserEntity, 'u')
         .leftJoinAndSelect('u.userRole', 'ur')
         .where('u.id = :userId AND u.audIsActive = 1', { userId })
         .getOne();
   }

   async registerSimpleUser(
      user: UserDto,
      queryRunner?: QueryRunner,
   ): Promise<IUser> {
      const manager = queryRunner?.manager || this.userRepository.manager;

      const instUser = this.userRepository.create({
         ...user,
      });

      return await manager.save(instUser);
   }

   async updateUserData(
      userId: number,
      partialUser: Partial<IUser>,
      queryRunner: QueryRunner,
   ): Promise<void> {
      await queryRunner.manager
         .createQueryBuilder()
         .update(UserEntity)
         .set({ ...partialUser })
         .where('id = :id', { id: userId })
         .andWhere('audIsActive = 1')
         .execute();
   }

   async hardDeleteUser(userId: number) {
      const exists = await this.dataSource.getRepository(UserEntity).findOne({
         where: { id: userId },
         relations: ['contact', 'contact.email', 'contact.phone'],
      });

      if (!exists) {
         throw new NotFoundException('No se encontró el usuario.');
      }

      const qr = this.dataSource.createQueryRunner();
      await qr.connect();
      await qr.startTransaction();

      try {
         await qr.manager.query(
            `DELETE al
           FROM t_users al
          WHERE ul.user_id = ?`,
            [userId],
         );

         // Roles
         await qr.manager
            .createQueryBuilder()
            .delete()
            .from(UserRoleEntity)
            .where('user_id = :uid', { uid: userId })
            .execute();

         await qr.manager
            .createQueryBuilder()
            .delete()
            .from(AuthEntity)
            .where('user_id = :uid', { uid: userId })
            .execute();

         await qr.manager.getRepository(UserEntity).delete({ id: userId });

         await qr.manager
            .createQueryBuilder()
            .delete()
            .from(UserEntity)
            .where('user_id = :uid', { uid: userId })
            .execute();

         await qr.commitTransaction();

         return {
            statusCode: HttpStatus.OK,
            message: 'Usuario y datos relacionados eliminados.',
         };
      } catch (e) {
         await qr.rollbackTransaction();
         this.logger.error(e);
         throw e;
      } finally {
         await qr.release();
      }
   }
}
