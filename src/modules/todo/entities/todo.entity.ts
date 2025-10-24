import { BaseMasterTableEntity } from 'src/common';
import {
   Column,
   Entity,
   JoinColumn,
   ManyToOne,
   PrimaryGeneratedColumn,
   UpdateDateColumn,
} from 'typeorm';
import { ITodo } from '../types/todo-interfaces.model';
import { ETodoPriority } from '../types/enum/todo.enum';
import { UserEntity } from 'src/modules/users/entities/user.entity';

@Entity('t_todo')
export class TodoEntity extends BaseMasterTableEntity implements ITodo {
   @PrimaryGeneratedColumn('increment', { name: 'todo_id', type: 'bigint' })
   id: number;

   @Column('varchar', { name: 'name', length: 255, nullable: false })
   name: string;

   @Column('varchar', { name: 'priority', length: 255, nullable: false })
   priority: ETodoPriority;

   @Column('boolean', { name: 'finished', default: false })
   finished: boolean;

   @ManyToOne(() => UserEntity, (u) => u.todos, { onDelete: 'CASCADE' })
   @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
   user: UserEntity;

   @UpdateDateColumn({
      name: 'updated_at',
      type: 'timestamp',
      nullable: true,
   })
   audUpdatedAt: Date;
}
