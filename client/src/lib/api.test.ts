import type { AxiosAdapter, AxiosRequestConfig } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api, setUnauthorizedHandler } from './api'

const failWith = (status: number): AxiosAdapter => (config) =>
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
    await expect(
      api.get('/employees', { adapter: failWith(401) } as AxiosRequestConfig),
    ).rejects.toBeTruthy()
  })
})
