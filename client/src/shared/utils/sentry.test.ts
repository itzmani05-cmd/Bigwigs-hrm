import { describe, expect, it, vi } from 'vitest'

const init = vi.fn()
vi.mock('@sentry/react', () => ({ init, browserTracingIntegration: vi.fn(() => ({ name: 'bt' })) }))

describe('sentry init', () => {
  it('initialises disabled in tests (no DSN) without throwing', async () => {
    await import('./sentry')
    expect(init).toHaveBeenCalledTimes(1)
    expect(init.mock.calls[0][0]).toMatchObject({ enabled: false, integrations: [] })
  })
})
