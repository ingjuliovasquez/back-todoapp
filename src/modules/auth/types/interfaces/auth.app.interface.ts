import { ISuccessResponse } from 'src/common';
import { LoginDto } from '../../dtos/login.dto';

export interface IUCLogin {
   execute(loginDto: LoginDto): Promise<ISuccessResponse<IResponseLogin>>;
}

export interface IResponseLogin {
   token: string;
}
