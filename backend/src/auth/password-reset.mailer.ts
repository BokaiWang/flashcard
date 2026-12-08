import {
  AuthenticationRegistry,
  PasswordResetHandler,
  type PasswordResetLink,
} from '@nestjs/authentication';
import { Injectable, Logger } from '@nestjs/common';
import { Mailer, type Mailable } from '@nestjs/mail';
import { DatabaseService } from '../database/database.service.js';
import { passwordResetMessage } from '../mail/templates/password-reset.js';
import { UsersService } from '../users/users.service.js';

const RESET_INTERVAL_MS = 60_000;

type ResetAccount = { id: string; email: string; passwordHash: string };

@Injectable()
class PasswordResetMail implements Mailable<PasswordResetLink> {
  render({ url }: PasswordResetLink) {
    return {
      subject: 'Reset your Flashcard password',
      html: passwordResetMessage(url),
    };
  }
}

@Injectable()
export class PasswordResetMailer extends PasswordResetHandler {
  private readonly logger = new Logger(PasswordResetMailer.name);

  constructor(
    private readonly database: DatabaseService,
    private readonly users: UsersService,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('passwordReset', this);
  }

  async findUser(email: string): Promise<ResetAccount | null> {
    const user = await this.users.findOneByEmail(email);
    if (!user?.password) return null;

    return {
      id: user.id,
      email: user.email,
      passwordHash: user.password,
    };
  }

  async reserveRequest(email: string): Promise<boolean> {
    if (
      process.env.NODE_ENV === 'production' &&
      (!process.env.SMTP_URL?.trim() || !process.env.MAIL_FROM?.trim())
    ) {
      this.logger.warn('Password reset email is unavailable.');
      return false;
    }

    const account = await this.findUser(email);
    if (!account) return false;

    const now = new Date();
    const reserved = await this.database.user.updateMany({
      where: {
        id: account.id,
        email: account.email,
        password: account.passwordHash,
        OR: [
          { passwordResetSentAt: null },
          {
            passwordResetSentAt: {
              lte: new Date(now.getTime() - RESET_INTERVAL_MS),
            },
          },
        ],
      },
      data: { passwordResetSentAt: now },
    });
    return reserved.count === 1;
  }

  async send(link: PasswordResetLink) {
    await this.mailer.send(PasswordResetMail, { to: link.email, data: link });
  }

  updatePassword(userId: string, passwordHash: string) {
    return this.users.updatePassword(userId, passwordHash);
  }
}
