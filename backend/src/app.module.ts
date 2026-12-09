import { Module } from '@nestjs/common';
import {
  FileTemplateEngine,
  LogMailTransport,
  MailModule,
  SmtpTransport,
} from '@nestjs/mail';
import { fileURLToPath } from 'node:url';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DecksModule } from './decks/decks.module.js';
import { DatabaseModule } from './database/database.module.js';
import { FlashcardsModule } from './flashcards/flashcards.module.js';
import { FlashcardProgressesModule } from './flashcard-progresses/flashcard-progresses.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DashboardModule } from './dashboard/dashboard.module.js';
import { frontendOrigins } from './config/frontend-origins.js';
import { googleOidcOptions } from './config/google-oidc.js';
import {
  emailVerificationUrl,
  passwordResetUrl,
} from './config/email-verification-url.js';

@Module({
  imports: [
    MailModule.forRootAsync({
      useFactory: () => ({
        transport: process.env.SMTP_URL
          ? new SmtpTransport({ url: process.env.SMTP_URL })
          : new LogMailTransport(),
        templates: new FileTemplateEngine({
          // Resolve the directory as a file URL so Vercel traces its assets.
          dir: fileURLToPath(new URL('./mail/templates/', import.meta.url)),
        }),
        from:
          process.env.MAIL_FROM?.trim() || 'Flashcard <accounts@example.com>',
      }),
    }),
    AuthenticationModule.forRootAsync({
      useFactory: () => ({
        session: {
          absoluteTtl: '14d',
          idleTtl: '3d',
          trustedOrigins: frontendOrigins,
        },
        emailVerification: { url: emailVerificationUrl() },
        passwordReset: { url: passwordResetUrl() },
        oidc: googleOidcOptions,
      }),
    }),
    AuthorizationModule.forRoot(),
    DecksModule,
    DatabaseModule,
    FlashcardsModule,
    FlashcardProgressesModule,
    UsersModule,
    AuthModule,
    DashboardModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
