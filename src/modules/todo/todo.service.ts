import {
   HttpStatus,
   Injectable,
   Logger,
   NotFoundException,
} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TodoEntity } from './entities/todo.entity';
import { DataSource, QueryRunner, Repository } from 'typeorm';
import { IUser } from '../users/types/interfaces/user.model.interface';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { FiltersTodoDto } from './dto/filters-todo.dto';
import { ISuccessResponse } from 'src/common';

@Injectable()
export class TodoService {
   private logger = new Logger('todo-service');
   constructor(
      @InjectRepository(TodoEntity)
      private readonly todoRepository: Repository<TodoEntity>,
      private readonly dataSource: DataSource,
   ) {}

   async createTask(
      createTodoDto: CreateTodoDto,
      user: IUser,
      queryRunner: QueryRunner,
   ): Promise<void> {
      const repo = queryRunner.manager.getRepository(TodoEntity);
      const instTodo = repo.create({
         ...createTodoDto,
         user: { id: +user.id } as any,
      });

      await repo.save(instTodo);
   }

   async updateTask(
      updateTodoDto: UpdateTodoDto,
      id: number,
      queryRunner: QueryRunner,
   ): Promise<number> {
      const manager = queryRunner?.manager || this.todoRepository.manager;

      const task = await manager.findOne(TodoEntity, {
         where: {
            id,
            audIsActive: true,
         },
      });

      if (!task) {
         this.logger.error(`No se encontro la tarea ${id}.`);
         throw new NotFoundException(`No se encontro la tarea ${id}.`);
      }
      const { affected } = await manager
         .createQueryBuilder()
         .update(TodoEntity)
         .set({
            ...updateTodoDto,
         })
         .where('todo_id = :id AND audIsActive = 1', { id })
         .execute();

      return affected || 0;
   }

   async getTaskList(
      filters: FiltersTodoDto,
      user: IUser,
   ): Promise<ISuccessResponse<TodoEntity[]>> {
      const { page = 1, limit = 10 } = filters;

      const queryRunner = this.dataSource.createQueryRunner();
      await queryRunner.connect();

      try {
         const skip = (page - 1) * limit;

         const [tasks, total] = await queryRunner.manager
            .getRepository(TodoEntity)
            .createQueryBuilder('todo')
            .where('todo.user_id = :userId AND todo.audIsActive = 1', {
               userId: user.id,
            })
            .orderBy('todo.id', 'DESC')
            .skip(skip)
            .take(limit)
            .getManyAndCount();

         return {
            statusCode: HttpStatus.OK,
            message: 'Lista de tareas completadas obtenida correctamente.',
            data: tasks,
            total,
            page,
            limit,
         };
      } catch (error) {
         console.error('Error obteniendo lista de tareas:', error);
         throw new Error('No se pudo obtener la lista de tareas.');
      } finally {
         await queryRunner.release();
      }
   }

   async getTaskById(
      id: number,
      user: IUser,
   ): Promise<ISuccessResponse<TodoEntity>> {
      const queryRunner = this.dataSource.createQueryRunner();

      await queryRunner.connect();
      await queryRunner.startTransaction();

      try {
         const task = await queryRunner.manager
            .createQueryBuilder(TodoEntity, 'todo')
            .where('todo.id = :id AND todo.audIsActive = 1', { id })
            .andWhere('todo.user.id = :userId', { userId: user.id })
            .getOne();

         if (!task) {
            throw new NotFoundException(`No se encontró la tarea ${id}`);
         }
         await queryRunner.commitTransaction();

         return {
            statusCode: HttpStatus.OK,
            message: 'Tarea encontrada',
            data: task,
         };
      } catch (_) {
         await queryRunner.rollbackTransaction();
         throw new NotFoundException('No se encontró la tarea');
      } finally {
         await queryRunner.release();
      }
   }

   async deleteTask(
      id: number,
      user: IUser,
      queryRunner: QueryRunner,
   ): Promise<number> {
      const exists = await queryRunner.manager
         .createQueryBuilder(TodoEntity, 'todo')
         .where('todo.id = :id AND todo.audIsActive = 1', { id })
         .andWhere('todo.user.id = :userId', { userId: user.id })
         .getOne();
      if (!exists) {
         throw new NotFoundException(`No se encontró la tarea ${id}`);
      }
      const task = await queryRunner.manager
         .createQueryBuilder()
         .update(TodoEntity)
         .set({
            audIsActive: false,
            audDeletedAt: new Date(),
         })
         .where('id = :id', { id })
         .execute();

      const { affected } = task;

      return affected || 0;
   }
}
