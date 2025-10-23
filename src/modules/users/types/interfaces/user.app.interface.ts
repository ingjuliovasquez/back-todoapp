import { RegisterUserDto } from '../../dtos/register-user.dto';
import { QueryRunner } from 'typeorm';

export interface IUCRegisterUser {
   execute(
      registerUserDto: RegisterUserDto,
      queryRunner: QueryRunner,
   ): Promise<void>;
}
