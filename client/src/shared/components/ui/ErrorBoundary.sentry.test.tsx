import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Sentry } from '../../utils/sentry'
import ErrorBoundary from './ErrorBoundary'

vi.mock('../../utils/sentry', () => ({ Sentry: { captureException: vi.fn() } }))

const Boom = () => {
  throw new Error('render failure')
}

describe('ErrorBoundary Sentry reporting', () => {
  it('reports a render error with its component stack', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    )
    expect(Sentry.captureException).toHaveBeenCalledTimes(1)
    const [error, ctx] = vi.mocked(Sentry.captureException).mock.calls[0]
    expect((error as Error).message).toBe('render failure')
    expect(ctx).toHaveProperty('extra.componentStack')
  })
})
