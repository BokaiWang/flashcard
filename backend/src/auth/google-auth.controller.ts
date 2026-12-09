import {
  Controller,
  ForbiddenException,
  Get,
  Header,
  HttpException,
  Logger,
  Query,
  Redirect,
} from '@nestjs/common';
import { OidcService, Public } from '@nestjs/authentication';
import { frontendOrigins } from '../config/frontend-origins.js';
import { googleOidcOptions } from '../config/google-oidc.js';
import { Prisma } from '../generated/prisma/client.js';

@Public()
@Controller('auth/oidc/google')
export class GoogleAuthController {
  private readonly logger = new Logger(GoogleAuthController.name);

  constructor(private readonly oidcService: OidcService) {}

  @Get('login')
  @Header('Cache-Control', 'no-store')
  @Redirect()
  async login() {
    if (!googleOidcOptions) return this.signInError('unavailable');

    try {
      return await this.oidcService.start('google');
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2021'
      ) {
        this.logger.warn(
          'Could not start Google sign-in. The OIDC state table is missing. Apply the database migrations.',
        );
      } else {
        const reason =
          error instanceof Prisma.PrismaClientKnownRequestError
            ? `Prisma ${error.code}`
            : error instanceof HttpException
              ? `HTTP ${error.getStatus()}`
              : 'unexpected error';
        this.logger.warn(`Could not start Google sign-in (${reason}).`);
      }
      return this.signInError('unavailable');
    }
  }

  @Get('callback')
  @Header('Cache-Control', 'no-store')
  @Header('Referrer-Policy', 'no-referrer')
  @Redirect()
  async callback(@Query() query: Record<string, unknown>) {
    if (!googleOidcOptions) return this.signInError('unavailable');

    try {
      await this.oidcService.finish('google', query);
      return { url: new URL('/home', frontendOrigins[0]).href };
    } catch (error) {
      if (query.error === 'access_denied') return this.signInError('cancelled');
      if (error instanceof ForbiddenException)
        return this.signInError('account');
      this.logger.warn('Could not complete Google sign-in.');
      return this.signInError('failed');
    }
  }

  private signInError(reason: string) {
    const url = new URL('/sign-in', frontendOrigins[0]);
    url.searchParams.set('google', reason);
    return { url: url.href };
  }
}
