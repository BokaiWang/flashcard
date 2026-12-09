import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { DatabaseModule } from '../database/database.module.js';
import { UsersModule } from '../users/users.module.js';
import { PrismaSessionStore } from './prisma-session.store.js';
import { SessionAuth } from './session-auth.provider.js';
import { EmailVerificationController } from './email-verification.controller.js';
import { EmailVerificationRequests } from './email-verification-requests.service.js';
import { EmailVerificationMailer } from './email-verification.mailer.js';
import { PrismaEmailTokenStore } from './prisma-email-token.store.js';
import { PasswordResetController } from './password-reset.controller.js';
import { PasswordResetMailer } from './password-reset.mailer.js';
import { GoogleAuthController } from './google-auth.controller.js';
import { GoogleAccountResolver } from './google-account.resolver.js';
import { PrismaOidcStateStore } from './prisma-oidc-state.store.js';

@Module({
  imports: [DatabaseModule, UsersModule],
  controllers: [
    AuthController,
    EmailVerificationController,
    PasswordResetController,
    GoogleAuthController,
  ],
  providers: [
    AuthService,
    SessionAuth,
    PrismaSessionStore,
    PrismaEmailTokenStore,
    EmailVerificationMailer,
    EmailVerificationRequests,
    PasswordResetMailer,
    GoogleAccountResolver,
    PrismaOidcStateStore,
  ],
})
export class AuthModule {}
