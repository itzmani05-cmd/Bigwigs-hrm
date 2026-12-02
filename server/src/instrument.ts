import * as Sentry from '@sentry/nestjs';
import { buildSentryOptions } from './common/sentry-config';

// Must be imported before anything else in main.ts. Without SENTRY_DSN (local
// dev, tests) Sentry stays off and nothing is sent. Configuration and data
// scrubbing live in common/sentry-config.ts.
try {
  Sentry.init(buildSentryOptions(process.env));
} catch (error) {
  // Monitoring must never stop the API from starting.
  console.warn('Sentry failed to initialise:', error);
}
