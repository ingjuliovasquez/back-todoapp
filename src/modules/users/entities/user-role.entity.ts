import { BaseMasterTableEntity, ERole } from 'src/common';
import {
   Column,
   Entity,
   JoinColumn,
   ManyToOne,
   PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { IUserRole } from '../types/interfaces/user.model.interface';

@Entity('t_user_role')
export class UserRoleEntity extends BaseMasterTableEntity implements IUserRole {
   @PrimaryGeneratedColumn('increment', {
      name: 'user_role_id',
      type: 'bigint',
   })
   id: number;

   @Column('varchar', { name: 'role', length: 20, nullable: false })
   role: ERole;

   @ManyToOne(() => UserEntity, (u) => u.userRole, { onDelete: 'CASCADE' })
   @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
   user: UserEntity;
}
