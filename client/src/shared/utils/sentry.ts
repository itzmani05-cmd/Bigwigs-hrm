import * as Sentry from '@sentry/react'
import { buildSentryOptions } from './sentryConfig'

// Injected at build time by vite.config.ts (only the four SENTRY_* settings).
declare const __SENTRY_ENV__: Record<string, string> | undefined

// Imported first in main.tsx. Without SENTRY_DSN (or outside production
// builds) Sentry stays off and nothing is sent. No session replay.
try {
  const options = buildSentryOptions({ ...import.meta.env, ...(typeof __SENTRY_ENV__ === 'undefined' ? {} : __SENTRY_ENV__) })
  Sentry.init({
    ...options,
    integrations: options.enabled ? [Sentry.browserTracingIntegration()] : [],
  })
} catch (error) {
  // Monitoring must never stop the app from loading.
  console.warn('Sentry failed to initialise', error)
}

export { Sentry }
