import { AxiosError, type AxiosAdapter, type AxiosRequestConfig } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api, getApiErrorMessage, setUnauthorizedHandler } from './client'

const failWith =
  (status: number): AxiosAdapter =>
  (config) =>
    Promise.reject(
      Object.assign(new Error(`HTTP ${status}`), {
        isAxiosError: true,
        config,
        response: { status, data: {}, headers: {}, config, statusText: '' },
      }),
    )

const request = (url: string, status: number) =>
  api.get(url, { adapter: failWith(status) } as AxiosRequestConfig).catch(() => undefined)

describe('api 401 handling', () => {
  afterEach(() => setUnauthorizedHandler(null))

  it('notifies the handler when a normal request returns 401', async () => {
    const handler = vi.fn()
    setUnauthorizedHandler(handler)
    await request('/employees', 401)
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('ignores 401s from auth endpoints (wrong password, not signed in)', async () => {
    const handler = vi.fn()
    setUnauthorizedHandler(handler)
    await request('/auth/login', 401)
    await request('/auth/me', 401)
    expect(handler).not.toHaveBeenCalled()
  })

  it('ignores other error statuses', async () => {
    const handler = vi.fn()
    setUnauthorizedHandler(handler)
    await request('/employees', 403)
    await request('/employees', 500)
    expect(handler).not.toHaveBeenCalled()
  })

  it('still rejects so callers can handle the error', async () => {
    await expect(api.get('/employees', { adapter: failWith(401) } as AxiosRequestConfig)).rejects.toBeTruthy()
  })
})

const httpError = (status: number, data: unknown) =>
  new AxiosError('failed', String(status), undefined, undefined, {
    status,
    data,
    statusText: '',
    headers: {},
    config: {} as never,
  })

describe('getApiErrorMessage for rate limiting', () => {
  it("shows a sign-in lockout's own message, which says how long to wait", () => {
    const error = httpError(429, { message: 'Too many failed sign-in attempts. Try again in 15 minutes.' })
    expect(getApiErrorMessage(error)).toBe('Too many failed sign-in attempts. Try again in 15 minutes.')
  })

  it("replaces the rate limiter's generic text with a friendly one", () => {
    const error = httpError(429, { message: 'ThrottlerException: Too Many Requests' })
    expect(getApiErrorMessage(error)).toBe('Too many attempts. Please wait a minute and try again.')
  })

  it('uses the friendly text when a 429 has no message', () => {
    expect(getApiErrorMessage(httpError(429, {}))).toBe('Too many attempts. Please wait a minute and try again.')
  })

  it('joins validation messages and falls back for non-HTTP errors', () => {
    expect(getApiErrorMessage(httpError(400, { message: ['a is required', 'b is invalid'] }))).toBe(
      'a is required, b is invalid',
    )
    expect(getApiErrorMessage(new Error('boom'), 'Fallback')).toBe('Fallback')
  })
})
