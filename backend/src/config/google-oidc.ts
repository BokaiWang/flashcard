import 'dotenv/config';
import { google, type OidcOptions } from '@nestjs/authentication';

export const googleCallbackPath = '/api/auth/oidc/google/callback';

function readGoogleOidcOptions(): OidcOptions | undefined {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId && !clientSecret) return undefined;
  if (!clientId || !clientSecret) {
    throw new Error(
      'Google sign-in requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.',
    );
  }

  const production = process.env.NODE_ENV === 'production';
  const callbackUrl =
    process.env.GOOGLE_CALLBACK_URL?.trim() ||
    (production ? '' : `http://localhost:5173${googleCallbackPath}`);
  const url = URL.canParse(callbackUrl) ? new URL(callbackUrl) : undefined;
  if (
    !url ||
    url.pathname !== googleCallbackPath ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    (url.protocol !== 'https:' &&
      (production ||
        url.protocol !== 'http:' ||
        !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)))
  ) {
    throw new Error(
      `Set GOOGLE_CALLBACK_URL to the public ${googleCallbackPath} URL.`,
    );
  }

  return {
    callbackUrl: url.href,
    providers: { google: google({ clientId, clientSecret }) },
    cookie: { secure: url.protocol === 'https:' },
  };
}

export const googleOidcOptions = readGoogleOidcOptions();
