import { BaseMasterTableEntity } from 'src/common';
import {
   Column,
   Entity,
   JoinColumn,
   OneToOne,
   PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from 'src/modules/users/entities/user.entity';
import { IAuth } from '../types/interfaces/auth.model.interface';

@Entity('t_auth')
export class AuthEntity extends BaseMasterTableEntity implements IAuth {
   @PrimaryGeneratedColumn('increment', { name: 'auth_id', type: 'bigint' })
   id: number;

   @Column('varchar', { name: 'password', length: 255, nullable: false })
   password: string;

   @OneToOne(() => UserEntity, (u) => u.auth, { onDelete: 'CASCADE' })
   @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
   user: UserEntity;
}
