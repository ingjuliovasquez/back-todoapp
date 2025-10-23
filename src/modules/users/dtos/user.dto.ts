import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class UserDto {
   @IsString()
   @IsNotEmpty()
   @MaxLength(150)
   @MinLength(1)
   name: string;
}
