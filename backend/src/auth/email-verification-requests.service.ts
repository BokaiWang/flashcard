import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { EmailVerificationService } from '@nestjs/authentication';
import { DatabaseService } from '../database/database.service.js';

const RESEND_INTERVAL_MS = 60_000;

@Injectable()
export class EmailVerificationRequests {
  constructor(
    private readonly database: DatabaseService,
    private readonly verification: EmailVerificationService,
  ) {}

  async send(userId: string) {
    const user = await this.database.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, emailVerifiedAt: true },
    });
    if (!user) throw new NotFoundException('Account not found.');
    if (user.emailVerifiedAt) return;

    if (
      process.env.NODE_ENV === 'production' &&
      (!process.env.SMTP_URL?.trim() || !process.env.MAIL_FROM?.trim())
    ) {
      throw new ServiceUnavailableException('Verification email is unavailable.');
    }

    const now = new Date();
    const reserved = await this.database.user.updateMany({
      where: {
        id: user.id,
        email: user.email,
        emailVerifiedAt: null,
        OR: [
          { emailVerificationSentAt: null },
          {
            emailVerificationSentAt: {
              lte: new Date(now.getTime() - RESEND_INTERVAL_MS),
            },
          },
        ],
      },
      data: { emailVerificationSentAt: now },
    });
    if (reserved.count === 0) {
      throw new HttpException(
        'Wait one minute before requesting another verification email.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    await this.verification.send(user);
  }
}
