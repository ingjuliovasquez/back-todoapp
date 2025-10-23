import {
   HttpStatus,
   Injectable,
   Logger,
   NotFoundException,
} from '@nestjs/common';
import { ISuccessResponse } from 'src/common';
import { DataSource } from 'typeorm';
import { TodoService } from '../todo.service';
import { UpdateTodoDto } from '../dto/update-todo.dto';

@Injectable()
export class UCUpdateTodoService {
   private logger = new Logger('UC-update-todo-service');
   constructor(
      private readonly dataSource: DataSource,
      private readonly todoService: TodoService,
   ) {}
   async execute(
      updateTodoDto: UpdateTodoDto,
      idTodo: number,
   ): Promise<ISuccessResponse<void>> {
      const queryRunner = this.dataSource.createQueryRunner();
      try {
         await queryRunner.connect();
         await queryRunner.startTransaction();
         const affected = await this.todoService.updateTask(
            updateTodoDto,
            idTodo,
            queryRunner,
         );
         if (affected < 1) {
            this.logger.error(`No se pudo actualizar la tarea ${idTodo}.`);
            throw new NotFoundException(`No se actualizo la tarea ${idTodo}.`);
         }

         await queryRunner.commitTransaction();
         return {
            statusCode: HttpStatus.OK,
            message: `Se actualizo la tarea ${idTodo}`,
         };
      } catch (error) {
         await queryRunner.rollbackTransaction();
         throw error;
      } finally {
         await queryRunner.release();
      }
   }
}
