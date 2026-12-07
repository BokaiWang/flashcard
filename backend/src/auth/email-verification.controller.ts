import {
  BadRequestException,
  Body,
  Controller,
  Header,
  HttpCode,
  Post,
} from '@nestjs/common';
import {
  Authenticate,
  CurrentUser,
  EmailVerificationService,
  Public,
} from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { AuthService } from './auth.service.js';
import { EmailVerificationTokenDto } from './dto/email-verification-token.dto.js';
import { SignInDto } from './dto/sign-in.dto.js';
import { EmailVerificationRequests } from './email-verification-requests.service.js';
import type { AuthenticatedUser } from './types.js';

@Controller('auth')
export class EmailVerificationController {
  constructor(
    private readonly verification: EmailVerificationService,
    private readonly requests: EmailVerificationRequests,
    private readonly authService: AuthService,
  ) {}

  @Public()
  @Post('verify-email')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @Header(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'",
  )
  async verify(@Body() { token }: EmailVerificationTokenDto) {
    const verified = await this.verification.verify(token);
    if (!verified) {
      throw new BadRequestException(
        'This verification link is invalid or expired. Request a new email.',
      );
    }
    return { verified: true };
  }

  @Post('resend-verification')
  @Authenticate()
  @Can.Anyone()
  @HttpCode(204)
  async resend(@CurrentUser() user: AuthenticatedUser) {
    await this.requests.send(user.id);
  }

  @Public()
  @Post('resend-verification-with-password')
  @HttpCode(204)
  async resendWithPassword(@Body() credentials: SignInDto) {
    const user = await this.authService.validateCredentials(credentials);
    await this.requests.send(user.id);
  }
}
