import { frontendOrigins } from './frontend-origins.js';

function publicAuthPageUrl(path: string) {
  const url = new URL(path, frontendOrigins[0]);
  if (process.env.NODE_ENV === 'production' && url.protocol !== 'https:') {
    throw new Error(
      'Use an HTTPS FRONTEND_ORIGINS entry for authentication links.',
    );
  }
  return url.href;
}

export function emailVerificationUrl() {
  return publicAuthPageUrl('/verify-email');
}

export function passwordResetUrl() {
  return publicAuthPageUrl('/reset-password');
}
