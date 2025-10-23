import { ERole } from '../enums';

interface IBaseResponse {
   message: string | string[];
   statusCode: number;
}

export interface ISuccessResponse<T> extends IBaseResponse {
   [key: string]: T | number | string | string[] | null | undefined;
   data?: T | null;
}

export interface IErrorResponseInterface extends IBaseResponse {
   path?: string;
}

export interface IBaseMasterTable {
   audCreatedAt: Date;
   audDeletedAt: Date;
   audIsActive: boolean;
}

export interface IPayloadTokenLogin {
   userId: number;
   email: string;
   role: ERole;
}

export interface IResPagination {
   total: number;
   page: number;
   limit: number;
   totalPages: number;
}
