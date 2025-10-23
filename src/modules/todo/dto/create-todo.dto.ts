import {
   IsBoolean,
   IsEnum,
   IsNotEmpty,
   IsOptional,
   IsString,
} from 'class-validator';
import { ETodoPriority } from '../types/enum/todo.enum';

export class CreateTodoDto {
   @IsString()
   @IsNotEmpty()
   name: string;

   @IsEnum(ETodoPriority)
   @IsNotEmpty()
   priority: ETodoPriority;

   @IsBoolean()
   @IsOptional()
   finished: boolean;
}
