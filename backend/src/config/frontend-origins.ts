import 'dotenv/config';

function readFrontendOrigins(): string[] {
  const configuredOrigins = process.env.FRONTEND_ORIGINS?.trim();
  if (!configuredOrigins) {
    if (process.env.NODE_ENV?.trim().toLowerCase() === 'production') {
      throw new Error('FRONTEND_ORIGINS must be set in production.');
    }
    return ['http://localhost:5173'];
  }

  const origins = configuredOrigins.split(',').map((entry) => {
    const value = entry.trim();
    const url = URL.canParse(value) ? new URL(value) : undefined;
    if (
      !url ||
      (url.protocol !== 'https:' && url.protocol !== 'http:') ||
      url.username ||
      url.password ||
      url.pathname !== '/' ||
      url.search ||
      url.hash
    ) {
      throw new Error(
        'FRONTEND_ORIGINS must contain comma-separated HTTP(S) origins without paths, credentials, queries, or fragments.',
      );
    }
    return url.origin;
  });

  return [...new Set(origins)];
}

export const frontendOrigins = readFrontendOrigins();
