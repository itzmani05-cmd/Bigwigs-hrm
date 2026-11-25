import { AlertTriangle } from 'lucide-react'
import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Sentry } from '@/shared/utils/sentry'

interface ErrorBoundaryProps {
  children: ReactNode
  /** When this changes (e.g. the route), a previously caught error is cleared. */
  resetKey?: unknown
  /** Fills the whole screen instead of just the page area. */
  fullScreen?: boolean
}

interface ErrorBoundaryState {
  error: Error | null
  resetKey: unknown
}

/**
 * Catches render errors (and failed lazy-page downloads, which happen after a
 * new deploy) so one broken page shows a message instead of a blank screen.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null, resetKey: this.props.resetKey }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  static getDerivedStateFromProps(props: ErrorBoundaryProps, state: ErrorBoundaryState) {
    if (props.resetKey === state.resetKey) return null
    return { error: null, resetKey: props.resetKey }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled render error', error, info.componentStack)
    Sentry.captureException(error, { extra: { componentStack: info.componentStack } })
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div
        role="alert"
        className={`flex flex-col items-center justify-center gap-3 px-4 text-center ${
          this.props.fullScreen ? 'min-h-screen bg-surface' : 'flex-1 py-24'
        }`}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-danger/10 text-danger-text">
          <AlertTriangle size={26} />
        </span>
        <h1 className="text-page-title text-on-surface">Something went wrong</h1>
        <p className="max-w-sm text-sm text-on-surface-variant">
          This page failed to load. Reloading usually fixes it, especially after an update.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          Reload page
        </button>
      </div>
    )
  }
}

export default ErrorBoundary
