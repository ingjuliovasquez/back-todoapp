import { IUser } from 'src/modules/users/types/interfaces/user.model.interface';
import { ETodoPriority } from './enum/todo.enum';

export interface ITodo {
   id: number;
   name: string;
   priority: ETodoPriority;
   finished: boolean;
   user: IUser;
}
