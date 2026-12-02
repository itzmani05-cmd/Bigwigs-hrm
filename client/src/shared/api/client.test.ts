import { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import * as Sentry from '@sentry/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { reportApiFailure } from './client'

vi.mock('@sentry/react', () => ({ captureException: vi.fn() }))

const failure = (status?: number) =>
  new AxiosError(
    'x',
    undefined,
    { method: 'post', url: '/payroll/run?token=SECRET', data: '{"salary":1}' } as InternalAxiosRequestConfig,
    undefined,
    status ? ({ status, data: {}, headers: { 'x-request-id': 'rid' }, statusText: '', config: {} } as never) : undefined,
  )

describe('reportApiFailure', () => {
  beforeEach(() => vi.mocked(Sentry.captureException).mockClear())

  it('ignores 4xx', () => {
    for (const s of [400, 401, 403, 404, 429]) reportApiFailure(failure(s))
    expect(Sentry.captureException).not.toHaveBeenCalled()
  })

  it('reports 5xx and network errors without body or query', () => {
    reportApiFailure(failure(500))
    reportApiFailure(failure(undefined))
    expect(Sentry.captureException).toHaveBeenCalledTimes(2)
    const [err, ctx] = vi.mocked(Sentry.captureException).mock.calls[0]
    expect(err).not.toBeInstanceOf(AxiosError)
    expect(JSON.stringify([String(err), ctx])).not.toMatch(/SECRET|salary/)
    expect(String(err)).toContain('POST /payroll/run')
  })
})
