import { Module } from '@nestjs/common';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { TodoEntity } from './entities/todo.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UCCreateTodoService } from './application/create-todo.uc';
import { UserEntity } from '../users/entities/user.entity';
import { UCUpdateTodoService } from './application/update-todo.uc';
import { UCDeleteTodoService } from './application/delete-todo.uc';

@Module({
   imports: [TypeOrmModule.forFeature([TodoEntity, UserEntity])],
   controllers: [TodoController],
   providers: [
      TodoService,
      UCCreateTodoService,
      UCUpdateTodoService,
      UCDeleteTodoService,
   ],
   exports: [TodoService],
})
export class TodoModule {}
