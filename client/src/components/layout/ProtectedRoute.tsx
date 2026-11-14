import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import { useAuth } from '../../context/AuthContext'

/** Branded splash shown while the saved session is re-checked on a page refresh. */
const SessionSplash = () => (
  <div
    role="status"
    aria-live="polite"
    className="relative flex h-full min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-linear-to-b from-primary-fixed via-surface-container-lowest to-secondary-fixed/60"
  >
    <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />

    <img src={logo} alt="" width={274} height={128} decoding="async" className="splash-logo relative h-16 w-auto object-contain" />

    <div className="relative flex flex-col items-center gap-3">
      <div className="h-1 w-48 overflow-hidden rounded-full bg-primary/15">
        <div className="splash-bar h-full w-1/3 rounded-full bg-primary" />
      </div>
      <p className="text-xs font-medium tracking-wide text-on-surface-variant">Securing your session</p>
    </div>

    <span className="sr-only">Loading...</span>
  </div>
)

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return <SessionSplash />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />
  }

  return <>{children}</>
}

export default ProtectedRoute
