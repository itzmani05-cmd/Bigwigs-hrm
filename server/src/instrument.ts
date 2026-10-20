import * as Sentry from '@sentry/nestjs';

// Must be imported before anything else in main.ts. Without SENTRY_DSN (local
// dev, tests) Sentry stays off and nothing is sent.
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  enabled: Boolean(process.env.SENTRY_DSN),
  environment: process.env.NODE_ENV ?? 'development',
  tracesSampleRate: Number(process.env.SENTRY_TRACES_SAMPLE_RATE ?? 0.1),
  // HR data: personal data (cookies, IPs, request bodies) is not sent; that is the SDK default.
});
