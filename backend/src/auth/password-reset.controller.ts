import {
  BadRequestException,
  Body,
  Controller,
  Header,
  HttpCode,
  Logger,
  Post,
} from '@nestjs/common';
import { PasswordResetService, Public } from '@nestjs/authentication';
import { waitUntil } from '@vercel/functions';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { PasswordResetMailer } from './password-reset.mailer.js';

@Public()
@Controller('auth/password')
export class PasswordResetController {
  private readonly logger = new Logger(PasswordResetController.name);

  constructor(
    private readonly passwordReset: PasswordResetService,
    private readonly handler: PasswordResetMailer,
  ) {}

  @Post('forgot')
  @HttpCode(202)
  @Header('Cache-Control', 'no-store')
  forgot(@Body() { email }: ForgotPasswordDto) {
    waitUntil(this.requestReset(email));
  }

  private async requestReset(email: string) {
    try {
      if (!(await this.handler.reserveRequest(email))) return;
      this.passwordReset.request(email);
      // In @nestjs/authentication 0.1.8 this hook only waits for pending requests.
      await this.passwordReset.onModuleDestroy();
    } catch {
      this.logger.error('Could not queue the password reset email.');
    }
  }

  @Post('reset')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @Header('Referrer-Policy', 'no-referrer')
  @Header(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'",
  )
  async reset(@Body() { token, password }: ResetPasswordDto) {
    const result = await this.passwordReset.reset(token, password);
    if (!result) {
      throw new BadRequestException(
        'This password reset link is invalid or expired.',
      );
    }

    return { message: 'Password reset successfully.' };
  }
}
