import {
  Controller,
  Post,
  Body,
  ForbiddenException,
  HttpCode,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { SignInDto } from './dto/sign-in.dto.js';
import { Public, SignInService } from '@nestjs/authentication';
import { EmailVerificationRequests } from './email-verification-requests.service.js';

@Public()
@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(
    private readonly authService: AuthService,
    private readonly signInService: SignInService,
    private readonly verificationRequests: EmailVerificationRequests,
  ) {}

  @Post('sign-up')
  async signUp(@Body() createAuthDto: CreateAuthDto) {
    const user = await this.authService.signUp(createAuthDto);
    try {
      await this.verificationRequests.send(user.id, { initial: true });
    } catch {
      this.logger.warn('Could not send verification email after sign-up.');
    }
    const {
      id,
      email,
      firstName,
      lastName,
      createdAt,
      updatedAt,
      emailVerifiedAt,
    } = user;
    return {
      id,
      email,
      firstName,
      lastName,
      createdAt,
      updatedAt,
      emailVerifiedAt,
    };
  }

  @Post('sign-in')
  @HttpCode(200)
  async signIn(@Body() signInDto: SignInDto) {
    const user = await this.authService.validateCredentials(signInDto);
    if (!user.emailVerifiedAt) {
      throw new ForbiddenException({
        error: 'email_unverified',
        message: 'Verify your email address before signing in.',
      });
    }
    await this.signInService.signIn(user.id, {
      method: 'password',
    });

    const {
      id,
      email,
      firstName,
      lastName,
      createdAt,
      updatedAt,
      emailVerifiedAt,
    } = user;
    return {
      id,
      email,
      firstName,
      lastName,
      createdAt,
      updatedAt,
      emailVerifiedAt,
    };
  }

  @Post('sign-out')
  @HttpCode(204)
  async signOut() {
    const signedOut = await this.signInService.signOut();
    if (!signedOut) {
      throw new UnauthorizedException('No active session');
    }
    return;
  }
}
