import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Header,
  Headers,
  HttpCode,
  Logger,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import { PasswordResetService, Public } from '@nestjs/authentication';
import { waitUntil } from '@vercel/functions';
import type { Response } from 'express';
import { readFile } from 'node:fs/promises';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import {
  PasswordResetTokenDto,
  ResetPasswordDto,
} from './dto/reset-password.dto.js';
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

  @Get('reset')
  @Header('Content-Type', 'text/html; charset=utf-8')
  @Header('Cache-Control', 'no-store')
  @Header('Referrer-Policy', 'no-referrer')
  @Header(
    'Content-Security-Policy',
    "default-src 'none'; form-action 'self'; frame-ancestors 'none'",
  )
  async confirmation(@Query() { token }: PasswordResetTokenDto) {
    const template = await readFile(
      new URL('../mail/templates/reset-password.html', import.meta.url),
      'utf8',
    );
    return template.replace('{{ token }}', encodeURIComponent(token));
  }

  @Post('reset')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @Header('Referrer-Policy', 'no-referrer')
  @Header(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'",
  )
  async reset(
    @Body() { token, password }: ResetPasswordDto,
    @Headers('content-type') contentType: string | undefined,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.passwordReset.reset(token, password);
    if (!result) {
      throw new BadRequestException(
        'This password reset link is invalid or expired.',
      );
    }

    if (contentType?.startsWith('application/x-www-form-urlencoded')) {
      response.type('html');
      return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Password reset</title>
<h1>Password reset</h1>
<p>Return to Flashcard and sign in with your new password.</p>
</html>`;
    }

    return { message: 'Password reset successfully.' };
  }
}
