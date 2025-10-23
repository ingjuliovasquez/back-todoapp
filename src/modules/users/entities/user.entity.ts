import { BaseMasterTableEntity } from 'src/common';
import {
   Column,
   Entity,
   OneToMany,
   OneToOne,
   PrimaryGeneratedColumn,
} from 'typeorm';
import { UserRoleEntity } from './user-role.entity';
import { AuthEntity } from 'src/modules/auth/entities/auth.entity';
import { IUser } from '../types/interfaces/user.model.interface';
import { TodoEntity } from 'src/modules/todo/entities/todo.entity';

@Entity('t_users')
export class UserEntity extends BaseMasterTableEntity implements IUser {
   @PrimaryGeneratedColumn('increment', { name: 'user_id', type: 'bigint' })
   id: number;

   @Column('varchar', { name: 'name', length: 150, nullable: false })
   name: string;

   @Column('varchar', { name: 'email', length: 150, nullable: false })
   email: string;

   @OneToMany(() => UserRoleEntity, (ur) => ur.user, { onDelete: 'CASCADE' })
   userRole: UserRoleEntity[];

   @OneToOne(() => AuthEntity, (a) => a.user, { onDelete: 'CASCADE' })
   auth: AuthEntity;

   @OneToMany(() => TodoEntity, (c) => c.user, { onDelete: 'CASCADE' })
   todos: TodoEntity[];
}
