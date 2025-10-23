import { Body, Controller, Post } from '@nestjs/common';
import { UCLoginService } from 'src/modules/auth/application/login.uc';
import { LoginDto } from 'src/modules/auth/dtos/login.dto';
import { RegisterUserDto } from 'src/modules/users/dtos/register-user.dto';
import { UsersService } from 'src/modules/users/users.service';

@Controller()
export class AppAuthManagementController {
   constructor(
      private readonly usersService: UsersService,
      private readonly loginUC: UCLoginService,
   ) {}

   @Post('login')
   login(@Body() loginDto: LoginDto) {
      return this.loginUC.execute(loginDto);
   }

   @Post('register')
   register(@Body() registerDto: RegisterUserDto) {
      return this.usersService.register(registerDto);
   }
}
