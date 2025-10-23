import {
   Catch,
   HttpException,
   ExceptionFilter,
   ArgumentsHost,
} from '@nestjs/common';
import { IErrorResponseInterface } from '../interfaces';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
   catch(exception: HttpException, host: ArgumentsHost) {
      const ctx = host.switchToHttp();
      const response = ctx.getResponse();

      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse() as
         | { statusCode: number; message: string[]; error: string }
         | { statusCode: number; message: string; error: string };
      const errorResponse: IErrorResponseInterface = {
         statusCode: status || 500,
         message: exceptionResponse.message || 'Internal Server Error',
      };
      response.status(status).json(errorResponse);
   }
}
