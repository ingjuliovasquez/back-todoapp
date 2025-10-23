import {
   IsString,
   IsNotEmpty,
   IsOptional,
   IsEnum,
   IsBoolean,
} from 'class-validator';
import { ETodoPriority } from '../types/enum/todo.enum';

export class UpdateTodoDto {
   @IsString()
   @IsNotEmpty()
   @IsOptional()
   name: string;

   @IsEnum(ETodoPriority)
   @IsNotEmpty()
   @IsOptional()
   priority: ETodoPriority;

   @IsOptional()
   @IsBoolean()
   finished: boolean;
}
