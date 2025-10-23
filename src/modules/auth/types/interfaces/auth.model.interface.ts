import { IUser } from 'src/modules/users/types/interfaces/user.model.interface';

export interface IAuth {
   id: number;
   user: IUser;
   password: string;
}
