import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { SignInDto } from './dto/sign-in.dto.js';
import { Public, SignInService } from '@nestjs/authentication';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly signInService: SignInService,
  ) {}

  @Post('/sign-up')
  async signUp(@Body() createAuthDto: CreateAuthDto) {
    const user = await this.authService.signUp(createAuthDto);
    await this.signInService.signIn(user.id, { method: 'password' });
    const { id, email, firstName, lastName, createdAt, updatedAt } = user;
    return { id, email, firstName, lastName, createdAt, updatedAt };
  }

  @Post('/sign-in')
  @HttpCode(200)
  async signIn(@Body() signInDto: SignInDto) {
    const user = await this.authService.signIn(signInDto);
    const { session } = await this.signInService.signIn(user.id, {
      method: 'password',
    });
    console.log(session);
    const { id, email, firstName, lastName, createdAt, updatedAt } = user;
    return { id, email, firstName, lastName, createdAt, updatedAt };
  }
}
