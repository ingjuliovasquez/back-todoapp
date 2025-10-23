import {
   HttpStatus,
   Injectable,
   Logger,
   NotFoundException,
} from '@nestjs/common';
import { ISuccessResponse } from 'src/common';
import { CreateTodoDto } from '../dto/create-todo.dto';
import { DataSource, Repository } from 'typeorm';
import { IUser } from 'src/modules/users/types/interfaces/user.model.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/modules/users/entities/user.entity';
import { TodoService } from '../todo.service';

@Injectable()
export class UCCreateTodoService {
   private logger = new Logger('uc-create-todo');
   constructor(
      private readonly dataSource: DataSource,
      @InjectRepository(UserEntity)
      private readonly userRepository: Repository<UserEntity>,
      private readonly todoService: TodoService,
   ) {}
   async execute(
      createTodoDto: CreateTodoDto,
      user: IUser,
   ): Promise<ISuccessResponse<void>> {
      const queryRunner = this.dataSource.createQueryRunner();
      try {
         await queryRunner.connect();
         await queryRunner.startTransaction();
         const userOne = await queryRunner.manager.findOne(UserEntity, {
            where: {
               id: +user.id,
               audIsActive: true,
            },
         });

         if (!userOne) {
            this.logger.error('No se encontró el usuario');
            throw new NotFoundException('No se encontró el usuario');
         }

         await this.todoService.createTask(createTodoDto, user, queryRunner);

         await queryRunner.commitTransaction();
         return {
            statusCode: HttpStatus.CREATED,
            message: 'Se ha creado exitosamente',
         };
      } catch (error) {
         this.logger.error('Hubo un error al crear la nueva tarea.');
         await queryRunner.rollbackTransaction();
         throw error;
      } finally {
         await queryRunner.release();
      }
   }
}
