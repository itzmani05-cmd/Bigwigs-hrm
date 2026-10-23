import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.webp'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
}

const AuthLayout = ({ title, subtitle, children, footer }: AuthLayoutProps) => {
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-bg-subtle p-4 md:p-margin-page">
      <main className="auth-enter w-full max-w-md">
        <div className="flex flex-col items-center rounded-surface border border-border-base bg-surface-container-lowest p-8 shadow-sm md:p-10">
          <img src={logo} alt="BIGWIGS WORKOS Logo" width={274} height={128} decoding="async" className="app-logo mb-6 h-16 w-auto object-contain" />
          <h1 className="text-page-title text-center text-on-surface">{title}</h1>
          <p className="mt-2 text-center text-sm text-on-surface-variant">{subtitle}</p>
          <div className="mt-8 w-full">{children}</div>
        </div>
        {footer && <div className="mt-6 text-center">{footer}</div>}
        <nav aria-label="Legal" className="mt-6 flex justify-center gap-4 text-xs text-on-surface-variant">
          <Link to="/privacy" className="hover:text-on-surface">Privacy</Link>
          <Link to="/terms" className="hover:text-on-surface">Terms</Link>
        </nav>
      </main>
    </div>
  )
}

export default AuthLayout
