import {
   IsEmail,
   IsNotEmpty,
   IsString,
   Matches,
   MaxLength,
   MinLength,
} from 'class-validator';

export class RegisterUserDto {
   @IsString()
   @IsNotEmpty()
   name: string;

   @IsEmail()
   @IsNotEmpty()
   email: string;

   @IsString()
   @MinLength(8, { message: 'Password must be at least 8 characters long' })
   @MaxLength(16, { message: 'Password must not exceed 16 characters' })
   @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!#$\-*.%&/]).{8,16}$/, {
      message:
         'La contraseña debe tener al menos un número, una letra mayuscula y una letra minuscula y alguno de los siguientes simbolos (!#$-*.%&/)',
   })
   @IsNotEmpty()
   password: string;
}
