import { HttpException } from '@nestjs/common';
import type { ErrorEvent, EventHint, NodeOptions } from '@sentry/nestjs';

type Env = Record<string, string | undefined>;

/** Headers that may carry credentials; removed from every event. */
const SENSITIVE_HEADERS = [
  'authorization',
  'cookie',
  'set-cookie',
  'x-api-key',
  'x-csrf-token',
  'x-xsrf-token',
];

/** Parses a 0..1 sampling rate; anything invalid falls back. */
export const parseSampleRate = (
  raw: string | undefined,
  fallback: number,
): number => {
  if (raw === undefined || raw.trim() === '') return fallback;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 && value <= 1 ? value : fallback;
};

/**
 * Removes anything that could carry personal or secret data before an event
 * leaves the server: request bodies, cookies, credential headers, query
 * strings (reset tokens, filters) and the client IP.
 */
export const scrubEvent = <T extends ErrorEvent>(event: T): T => {
  const request = event.request;
  if (request) {
    delete request.data;
    delete request.cookies;
    delete request.query_string;
    if (request.url) request.url = request.url.split('?')[0];
    if (request.headers) {
      for (const name of Object.keys(request.headers)) {
        if (SENSITIVE_HEADERS.includes(name.toLowerCase())) {
          delete request.headers[name];
        }
      }
    }
  }
  if (event.user) {
    // Keep only the internal id.
    event.user = event.user.id ? { id: event.user.id } : undefined;
  }
  for (const crumb of event.breadcrumbs ?? []) {
    if (crumb.data) {
      delete crumb.data['http.query'];
      delete crumb.data['url.query'];
      if (typeof crumb.data.url === 'string') {
        crumb.data.url = crumb.data.url.split('?')[0];
      }
    }
  }
  return event;
};

/**
 * Expected 4xx responses (bad login, validation, forbidden, 404, rate limit)
 * are normal HRM behaviour, not application failures.
 */
export const isExpectedClientError = (exception: unknown): boolean =>
  exception instanceof HttpException && exception.getStatus() < 500;

export const beforeSend = (event: ErrorEvent, hint?: EventHint) =>
  isExpectedClientError(hint?.originalException) ? null : scrubEvent(event);

/** Builds the SDK options from the environment. Pure, so it is unit tested. */
export const buildSentryOptions = (env: Env): NodeOptions => {
  const dsn = env.SENTRY_DSN?.trim() || undefined;
  return {
    dsn,
    enabled: Boolean(dsn),
    environment: env.SENTRY_ENVIRONMENT || env.NODE_ENV || 'development',
    // Render exposes the deployed commit as RENDER_GIT_COMMIT.
    release: env.SENTRY_RELEASE || env.RENDER_GIT_COMMIT || undefined,
    tracesSampleRate: parseSampleRate(env.SENTRY_TRACES_SAMPLE_RATE, 0.1),
    // PII (cookies, IPs, bodies) is off by default in this SDK; scrubEvent
    // additionally strips it as a safety net.
    maxBreadcrumbs: 30,
    ignoreTransactions: [/\/health$/, /^OPTIONS /],
    beforeSend,
  };
};
