import { IsInt, IsNotEmpty, Min } from 'class-validator';

export class PaginationDto {
   @IsInt()
   @IsNotEmpty()
   @Min(0)
   page: number;

   @IsInt()
   @IsNotEmpty()
   @Min(1)
   limit: number;
}
