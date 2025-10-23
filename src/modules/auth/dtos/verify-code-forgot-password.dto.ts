import { IsNotEmpty, IsString } from 'class-validator';

export class VerifyCodeForgotPasswordDto {
   @IsString()
   @IsNotEmpty()
   code: string;
}
