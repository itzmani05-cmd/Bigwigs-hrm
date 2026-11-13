import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import AuthShowcase from './AuthShowcase'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
}

const AuthLayout = ({ title, subtitle, children, footer }: AuthLayoutProps) => {
  return (
    <div className="relative flex min-h-full items-center justify-center overflow-hidden bg-surface-container-lowest">
      <div className="auth-enter relative grid w-full bg-surface-container-lowest p-0 lg:h-[110vh] lg:grid-cols-[1.1fr_1fr] lg:p-4">
        <main className="flex flex-col justify-center gap-6 lg:order-2 px-6 pb-3 pt-3 sm:px-12 lg:px-16">
          <img src={logo} alt="BIGWIGS WORKOS Logo" width={274} height={128} decoding="async" className="app-logo mx-auto h-16 w-auto object-contain" />

          <div className="mx-auto w-full max-w-md">
            <h1 className="text-center font-heading text-[28px] font-bold leading-tight tracking-tight text-on-surface">{title}</h1>
            <p className="mx-auto mt-2 max-w-sm text-center text-base text-on-surface-variant">{subtitle}</p>
            <div className="mt-4 w-full">{children}</div>
            {footer && <div className="mt-4 text-center text-base text-on-surface-variant">{footer}</div>}
          </div>

          <nav aria-label="Legal" className="flex items-center justify-center gap-3 text-xs text-on-surface-variant">
            <Link to="/privacy" className="rounded px-1 transition-colors hover:text-primary hover:underline">Privacy Policy</Link>
            <span aria-hidden="true" className="h-3 w-px bg-border-base" />
            <Link to="/terms" className="rounded px-1 transition-colors hover:text-primary hover:underline">Terms of Service</Link>
          </nav>
        </main>

        <aside
          className="relative hidden flex-col items-center justify-center overflow-hidden rounded-surface bg-secondary-fixed px-10 py-4 lg:order-1 lg:flex"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-secondary/15" />
          <div className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-secondary/10" />

          <div className="relative w-full">
            <AuthShowcase />
          </div>
        </aside>
      </div>
    </div>
  )
}

export default AuthLayout
