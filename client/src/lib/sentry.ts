import * as Sentry from '@sentry/react'

const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined

// Without VITE_SENTRY_DSN (local dev, tests) Sentry stays off and nothing is sent.
Sentry.init({
  dsn,
  enabled: Boolean(dsn) && import.meta.env.PROD,
  environment: import.meta.env.MODE,
  tracesSampleRate: 0.1,
})

export { Sentry }
