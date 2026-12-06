import { frontendOrigins } from './frontend-origins.js';

function publicAuthUrl(path: string) {
  const production = process.env.NODE_ENV === 'production';
  const origin =
    process.env.EMAIL_VERIFICATION_API_ORIGIN?.trim() ||
    (production
      ? frontendOrigins[0]
      : `http://localhost:${process.env.PORT ?? 4000}`);
  const base = URL.parse(origin);
  if (
    !base ||
    (base.protocol !== 'https:' && (production || base.protocol !== 'http:')) ||
    base.username ||
    base.password
  ) {
    throw new Error('Set EMAIL_VERIFICATION_API_ORIGIN to a valid API origin.');
  }
  return new URL(path, base.origin).toString();
}

export function emailVerificationUrl() {
  return publicAuthUrl('/api/auth/verify-email');
}

export function passwordResetUrl() {
  return publicAuthUrl('/api/auth/password/reset');
}
