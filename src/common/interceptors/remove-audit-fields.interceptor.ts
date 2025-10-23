import {
   CallHandler,
   ExecutionContext,
   Injectable,
   NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class RemoveAuditFieldsInterceptor implements NestInterceptor {
   intercept(_: ExecutionContext, next: CallHandler): Observable<any> {
      return next.handle().pipe(map((data) => this.removeAuditFields(data)));
   }

   private removeAuditFields(data: any) {
      if (!data) return data;

      if (Array.isArray(data)) {
         return data.map((item) => this.removeAuditFields(item));
      }

      if (typeof data === 'object' && data !== null) {
         if (data instanceof Date) {
            return data;
         }
         const { audCreatedAt, audDeletedAt, audIsActive, ...cleanedData } =
            data;

         Object.keys(cleanedData).forEach((key) => {
            const value = cleanedData[key];
            if (
               typeof value === 'object' &&
               value !== null &&
               !(value instanceof Date)
            ) {
               if (Array.isArray(value)) {
                  cleanedData[key] = value.map((item) =>
                     this.removeAuditFields(item),
                  );
               } else {
                  cleanedData[key] = this.removeAuditFields(value);
               }
            }
         });

         return cleanedData;
      }

      return data;
   }
}
