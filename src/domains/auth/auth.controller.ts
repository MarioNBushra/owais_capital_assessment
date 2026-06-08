import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpDTO } from './dtos/signup.dto';
import { SignInDTO } from './dtos/signin.dto';
import { ApiTags } from '@nestjs/swagger';
import { UserResponseDTO } from '../users/dtos/user-response.dto';
import { plainToInstance } from 'class-transformer';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';

@Controller({
  path: 'auth',
  version: ['1'],
})
@ApiTags('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signup')
  @Serialize(UserResponseDTO)
  async signUp(@Body() user: SignUpDTO) {
    return await this.authService.signUp(user);
  }
  
  @Post('/signin')
  async signIn(@Body() body: SignInDTO) {
    return await this.authService.signIn(body.email, body.password);
  }
}
