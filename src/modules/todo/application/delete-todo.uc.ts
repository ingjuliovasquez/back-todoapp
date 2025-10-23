import {
   ConflictException,
   HttpStatus,
   Injectable,
   Logger,
} from '@nestjs/common';
import { ISuccessResponse } from 'src/common';
import { DataSource } from 'typeorm';
import { TodoService } from '../todo.service';
import { IUser } from 'src/modules/users/types/interfaces/user.model.interface';

@Injectable()
export class UCDeleteTodoService {
   private logger = new Logger('uc-delete-todo');
   constructor(
      private readonly dataSource: DataSource,
      private readonly todoService: TodoService,
   ) {}

   async execute(id: number, user: IUser): Promise<ISuccessResponse<void>> {
      const queryRunner = this.dataSource.createQueryRunner();
      try {
         await queryRunner.connect();
         await queryRunner.startTransaction();
         const affected = await this.todoService.deleteTask(
            id,
            user,
            queryRunner,
         );
         if (affected <= 0) {
            this.logger.error(`No se elimino la tarea ${id}`);
            throw new ConflictException(`No se elimino la tarea con id ${id}`);
         }

         await queryRunner.commitTransaction();
         return {
            statusCode: HttpStatus.OK,
            message: `Se elimino la tarea ${id}`,
         };
      } catch (error) {
         this.logger.error('Hubo un error al eliminar la tarea.');
         await queryRunner.rollbackTransaction();
         throw error;
      } finally {
         await queryRunner.release();
      }
   }
}
