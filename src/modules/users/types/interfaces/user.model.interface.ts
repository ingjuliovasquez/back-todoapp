import { ERole } from 'src/common';
import { IAuth } from 'src/modules/auth/types/interfaces/auth.model.interface';
import { ITodo } from 'src/modules/todo/types/todo-interfaces.model';

export interface IUser {
   id: number;
   name: string;
   userRole: IUserRole[];
   auth: IAuth;
   email: string;
   todos: ITodo[];
}

export interface IUserRole {
   id: number;
   user: IUser;
   role: ERole;
}

export interface IResGetUserLite {
   user: {
      id: number | string;
      name: string | null;
      email: string | null;
   };
}
