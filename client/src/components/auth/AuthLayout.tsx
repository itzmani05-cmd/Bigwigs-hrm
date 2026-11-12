import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import logoOnDark from '../../assets/logoOnDark.webp'
import LoginAnimation from './LoginAnimation'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
}

const AuthLayout = ({ title, subtitle, children, footer }: AuthLayoutProps) => {
  return (
    <div className="relative flex min-h-full items-center justify-center overflow-hidden bg-surface p-4 md:p-6">
      <div className="auth-enter relative grid w-full max-w-5xl overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-md lg:grid-cols-[5fr_6fr]">
        <aside
          className="relative hidden flex-col justify-between overflow-hidden bg-primary p-8 text-white lg:flex"
          aria-hidden="true"
        >
          <div className="relative">
            <img src={logoOnDark} alt="" width={274} height={128} decoding="async" className="h-14 w-auto object-contain" />
            <h2 className="mt-10 text-[38px] font-bold leading-[1.15] tracking-tight">
              One workspace for
              <br />
              your people and projects.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
              Attendance, leave, payroll and projects for your whole team.
            </p>
          </div>

          <div className="relative mt-4">
            <LoginAnimation />
          </div>
        </aside>

        <main className="flex flex-col justify-center px-6 py-6 sm:px-12 md:px-16">
          <img src={logo} alt="BIGWIGS WORKOS Logo" width={274} height={128} decoding="async" className="app-logo mb-4 h-12 w-auto self-start object-contain lg:hidden" />
          <h1 className="text-2xl font-semibold tracking-tight text-on-surface">{title}</h1>
          <p className="mt-1.5 text-sm text-on-surface-variant">{subtitle}</p>
          <div className="mt-5 w-full">{children}</div>
          {footer && <div className="mt-4 text-center">{footer}</div>}
          <nav aria-label="Legal" className="mt-5 flex items-center justify-center gap-3 text-xs text-on-surface-variant">
            <Link to="/privacy" className="rounded px-1 transition-colors hover:text-primary hover:underline">Privacy Policy</Link>
            <span aria-hidden="true" className="h-3 w-px bg-border-base" />
            <Link to="/terms" className="rounded px-1 transition-colors hover:text-primary hover:underline">Terms of Service</Link>
          </nav>
        </main>
      </div>
    </div>
  )
}

export default AuthLayout
