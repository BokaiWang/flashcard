import {
  AuthenticationRegistry,
  EmailVerificationHandler,
  type EmailVerificationLink,
} from '@nestjs/authentication';
import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { Mailer, type Mailable } from '@nestjs/mail';
import { UsersService } from '../users/users.service.js';

@Injectable()
class VerifyEmailMail implements Mailable<EmailVerificationLink> {
  render({ url }: EmailVerificationLink) {
    return {
      subject: 'Verify your Flashcard email address',
      template: 'verify-email-message',
      context: { url },
    };
  }
}

@Injectable()
export class EmailVerificationMailer extends EmailVerificationHandler {
  constructor(
    private readonly users: UsersService,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('emailVerification', this);
  }

  async send(link: EmailVerificationLink) {
    try {
      await this.mailer.send(VerifyEmailMail, { to: link.email, data: link });
    } catch {
      throw new ServiceUnavailableException(
        'Could not send the verification email. Please try again later.',
      );
    }
  }

  markVerified(userId: string, email: string) {
    return this.users.markEmailVerified(userId, email);
  }

  override isVerified(user: unknown) {
    return (
      typeof user === 'object' &&
      user !== null &&
      'emailVerifiedAt' in user &&
      user.emailVerifiedAt instanceof Date
    );
  }
}
