import {
   Body,
   Controller,
   Delete,
   Get,
   Param,
   Patch,
   Post,
   Query,
} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UCCreateTodoService } from './application/create-todo.uc';
import { GetRequestUserDecorator } from 'src/common/decorators/get-request-user.decorator';
import { IUser } from '../users/types/interfaces/user.model.interface';
import { AuthDecorator } from '../auth/decorators/auth.decorator';
import { ERole } from 'src/common';
import { UCUpdateTodoService } from './application/update-todo.uc';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { FiltersTodoDto } from './dto/filters-todo.dto';
import { TodoService } from './todo.service';
import { UCDeleteTodoService } from './application/delete-todo.uc';

@Controller('todo')
export class TodoController {
   constructor(
      private readonly createTodoServiceUC: UCCreateTodoService,
      private readonly updateTodoServiceUC: UCUpdateTodoService,
      private readonly deleteTodoServiceUC: UCDeleteTodoService,
      private readonly todoService: TodoService,
   ) {}

   @AuthDecorator(ERole.USER)
   @Post('create')
   createTodo(
      @Body() createTodoDto: CreateTodoDto,
      @GetRequestUserDecorator() user: IUser,
   ) {
      return this.createTodoServiceUC.execute(createTodoDto, user);
   }

   @AuthDecorator(ERole.USER)
   @Patch('update/:id')
   updateTodo(@Body() updateTodoDto: UpdateTodoDto, @Param('id') id: number) {
      return this.updateTodoServiceUC.execute(updateTodoDto, id);
   }

   @AuthDecorator(ERole.USER)
   @Get('list')
   getTaskList(
      @GetRequestUserDecorator() user: IUser,
      @Query() filters: FiltersTodoDto,
   ) {
      return this.todoService.getTaskList(filters, user);
   }

   @AuthDecorator(ERole.USER)
   @Get('list/:id')
   getTask(@GetRequestUserDecorator() user: IUser, @Param('id') id: number) {
      return this.todoService.getTaskById(id, user);
   }

   @AuthDecorator(ERole.USER)
   @Delete('list/:id')
   deleteTask(@GetRequestUserDecorator() user: IUser, @Param('id') id: number) {
      return this.deleteTodoServiceUC.execute(id, user);
   }
}
