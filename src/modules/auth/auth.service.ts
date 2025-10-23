import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryRunner, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { AuthEntity } from './entities/auth.entity';
import { IAuth } from './types/interfaces/auth.model.interface';
import { IUser } from '../users/types/interfaces/user.model.interface';

@Injectable()
export class AuthService {
   constructor(
      @InjectRepository(AuthEntity)
      private readonly authRepository: Repository<AuthEntity>,
   ) {}

   async register(password: string, user: IUser, queryRunner?: QueryRunner) {
      const passwordHash = await bcrypt.hash(password, 10);

      const instAuth = this.authRepository.create({
         password: passwordHash,
         user,
      });

      if (queryRunner) {
         return await queryRunner.manager.save(instAuth);
      }

      return await this.authRepository.save(instAuth);
   }

   async updatePassword(
      authId: number,
      newPassword: string,
      queryRunner?: QueryRunner,
   ): Promise<void> {
      const manager = queryRunner?.manager || this.authRepository.manager;
      const passwordHash = await bcrypt.hash(newPassword, 10);
      await manager
         .createQueryBuilder()
         .update(AuthEntity)
         .set({
            password: passwordHash,
         })
         .where('id = :authId', { authId })
         .execute();
   }

   async getAuthById(
      authId: number,
      queryRunner?: QueryRunner,
   ): Promise<IAuth | null> {
      const manager = queryRunner?.manager || this.authRepository.manager;

      return await manager.findOne(AuthEntity, {
         where: {
            id: authId,
            audIsActive: true,
         },
      });
   }

   async getAuthByUser(
      userId: number,
      queryRunner?: QueryRunner,
   ): Promise<IAuth | null> {
      const manager = queryRunner?.manager || this.authRepository.manager;

      return await manager.findOne(AuthEntity, {
         where: {
            user: {
               id: userId,
               audIsActive: true,
            },
         },
         select: {
            id: true,
         },
      });
   }
}
