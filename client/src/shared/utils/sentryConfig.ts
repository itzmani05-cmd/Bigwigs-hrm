import type { Breadcrumb, BrowserOptions, ErrorEvent, EventHint } from '@sentry/react'

type TransactionEvent = Parameters<NonNullable<BrowserOptions['beforeSendTransaction']>>[0]

type Env = Record<string, string | boolean | undefined>

export const parseSampleRate = (raw: unknown, fallback: number): number => {
  if (typeof raw !== 'string' || raw.trim() === '') return fallback
  const value = Number(raw)
  return Number.isFinite(value) && value >= 0 && value <= 1 ? value : fallback
}

/** Drops the query string and hash, which can carry tokens or filters. */
export const stripUrl = (url: string): string => url.split(/[?#]/)[0]

const SENSITIVE_HEADERS = ['authorization', 'cookie', 'set-cookie']

/** Removes bodies, cookies, credential headers and query strings. */
export const scrubEvent = <T extends ErrorEvent | TransactionEvent>(event: T): T => {
  const request = event.request
  if (request) {
    delete request.data
    delete request.cookies
    delete request.query_string
    if (request.url) request.url = stripUrl(request.url)
    if (request.headers) {
      for (const name of Object.keys(request.headers)) {
        if (SENSITIVE_HEADERS.includes(name.toLowerCase())) delete request.headers[name]
      }
    }
  }
  if (event.user) event.user = event.user.id ? { id: event.user.id } : undefined
  return event
}

/** Axios errors carry the request config (headers, body); keep only status info. */
export const beforeSend = (event: ErrorEvent, _hint?: EventHint): ErrorEvent | null =>
  scrubEvent(event)

export const beforeSendTransaction = (event: TransactionEvent): TransactionEvent => scrubEvent(event)

export const beforeBreadcrumb = (crumb: Breadcrumb): Breadcrumb | null => {
  // Typed text and clicks on HR forms can expose personal data.
  if (crumb.category === 'ui.input') return null
  if (crumb.data) {
    for (const key of ['url', 'from', 'to']) {
      const value = crumb.data[key]
      if (typeof value === 'string') crumb.data[key] = stripUrl(value)
    }
  }
  return crumb
}

/** Builds the init options from Vite env values. Pure, so it is unit tested. */
export const buildSentryOptions = (env: Env) => {
  // Plain SENTRY_* names (injected by vite.config.ts) win; VITE_SENTRY_* still work.
  const pick = (name: string) => {
    const plain = env[`SENTRY_${name}`]
    if (typeof plain === 'string' && plain.trim()) return plain.trim()
    const prefixed = env[`VITE_SENTRY_${name}`]
    return typeof prefixed === 'string' && prefixed.trim() ? prefixed.trim() : ''
  }
  const dsn = pick('DSN')
  const mode = String(env.MODE ?? 'development')
  const environment =
    pick('ENVIRONMENT') || mode
  const release =
    pick('RELEASE') ||
    (typeof env.VITE_VERCEL_GIT_COMMIT_SHA === 'string' && env.VITE_VERCEL_GIT_COMMIT_SHA) ||
    undefined
  return {
    dsn: dsn || undefined,
    // Only report from production builds, and only when a DSN is configured.
    enabled: Boolean(dsn) && env.PROD === true,
    environment,
    release,
    tracesSampleRate: parseSampleRate(pick('TRACES_SAMPLE_RATE'), 0.1),
    maxBreadcrumbs: 30,
    beforeSend,
    beforeSendTransaction,
    beforeBreadcrumb,
  }
}
