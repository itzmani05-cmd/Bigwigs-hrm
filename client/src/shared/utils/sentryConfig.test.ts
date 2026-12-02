import { describe, expect, it } from 'vitest'
import type { ErrorEvent } from '@sentry/react'
import { beforeBreadcrumb, beforeSend, buildSentryOptions, parseSampleRate, stripUrl } from './sentryConfig'

describe('buildSentryOptions', () => {
  it('is disabled without a DSN, even in production', () => {
    const o = buildSentryOptions({ PROD: true, MODE: 'production' })
    expect(o.enabled).toBe(false)
    expect(o.dsn).toBeUndefined()
  })

  it('is disabled in development even with a DSN', () => {
    expect(buildSentryOptions({ VITE_SENTRY_DSN: 'https://k@o.ingest.sentry.io/1', PROD: false, MODE: 'development' }).enabled).toBe(false)
  })

  it('is enabled in production with a DSN and uses env, release and rate', () => {
    const o = buildSentryOptions({
      VITE_SENTRY_DSN: 'https://k@o.ingest.sentry.io/1',
      PROD: true,
      MODE: 'production',
      VITE_SENTRY_ENVIRONMENT: 'staging',
      VITE_SENTRY_RELEASE: 'r1',
      VITE_SENTRY_TRACES_SAMPLE_RATE: '0.2',
    })
    expect(o).toMatchObject({ enabled: true, environment: 'staging', release: 'r1', tracesSampleRate: 0.2 })
  })

  it('falls back to MODE and the Vercel commit sha', () => {
    const o = buildSentryOptions({ PROD: true, MODE: 'production', VITE_VERCEL_GIT_COMMIT_SHA: 'abc' })
    expect(o.environment).toBe('production')
    expect(o.release).toBe('abc')
  })
})

describe('helpers', () => {
  it('parses sample rates safely', () => {
    expect(parseSampleRate(undefined, 0.1)).toBe(0.1)
    expect(parseSampleRate('5', 0.1)).toBe(0.1)
    expect(parseSampleRate('0.3', 0.1)).toBe(0.3)
  })

  it('strips query and hash', () => {
    expect(stripUrl('/reset?token=abc#x')).toBe('/reset')
  })

  it('scrubs request data, credentials and user details', () => {
    const event = {
      request: {
        url: 'https://app.test/reset?token=SECRET',
        data: { password: 'pw' },
        cookies: { a: 'b' },
        headers: { Authorization: 'Bearer x', Accept: '*/*' },
      },
      user: { id: 'u1', email: 'a@b.c' },
    } as unknown as ErrorEvent
    const out = JSON.stringify(beforeSend(event))
    for (const leak of ['SECRET', 'pw', 'Bearer', 'a@b.c']) expect(out).not.toContain(leak)
    expect(out).toContain('u1')
  })

  it('drops input breadcrumbs and strips urls from others', () => {
    expect(beforeBreadcrumb({ category: 'ui.input', message: 'typed' })).toBeNull()
    const crumb = beforeBreadcrumb({ category: 'navigation', data: { from: '/a?x=1', to: '/b?y=2' } })
    expect(crumb?.data).toEqual({ from: '/a', to: '/b' })
  })
})
