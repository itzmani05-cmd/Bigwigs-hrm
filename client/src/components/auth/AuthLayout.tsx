import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import logoOnDark from '../../assets/logoOnDark.webp'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
}

const FEATURES = [
  { title: 'Attendance & leave', text: 'Track time, apply for leave and approve requests in one place.' },
  { title: 'Payroll & payslips', text: 'Payslips and salary records, always accurate and on file.' },
  { title: 'Projects & teams', text: 'Tasks, people and conversations together in one workspace.' },
]

const AuthLayout = ({ title, subtitle, children, footer }: AuthLayoutProps) => {
  return (
    <div className="grid min-h-full lg:grid-cols-[1fr_1fr] xl:grid-cols-[5fr_4fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-sidebar px-14 py-12 text-sidebar-text lg:flex" aria-hidden="true">
        {/* Quiet concentric arcs: structure rather than decoration. */}
        <svg
          className="pointer-events-none absolute -bottom-40 -right-40 h-[34rem] w-[34rem] text-white/[0.07]"
          viewBox="0 0 400 400"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          {[60, 100, 140, 180, 220, 260].map((r) => (
            <circle key={r} cx="400" cy="400" r={r} />
          ))}
        </svg>

        <img src={logoOnDark} alt="" width={274} height={128} decoding="async" className="relative h-12 w-auto self-start object-contain" />

        <div className="relative max-w-lg">
          <span className="block h-1 w-12 bg-sidebar-accent" />
          <h2 className="mt-6 text-[40px] font-semibold leading-[1.15] tracking-tight text-sidebar-text-strong">
            One workspace for your people and your projects.
          </h2>
          <ol className="mt-12 space-y-6">
            {FEATURES.map((feature, index) => (
              <li key={feature.title} className="flex gap-5 border-t border-white/10 pt-5">
                <span className="pt-0.5 font-mono text-sm text-sidebar-accent">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block text-base font-semibold text-sidebar-text-strong">{feature.title}</span>
                  <span className="mt-1 block text-sm leading-6">{feature.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <p className="relative text-xs text-sidebar-muted">© {new Date().getFullYear()} Bigwigs WorkOS</p>
      </aside>

      <div className="flex min-h-full flex-col items-center justify-center bg-surface-container-lowest p-4 md:p-margin-page lg:bg-surface-container-lowest">
        <main className="auth-enter w-full max-w-md">
          <div className="flex flex-col p-2 md:p-6 lg:px-0">
            <img src={logo} alt="BIGWIGS WORKOS Logo" width={274} height={128} decoding="async" className="app-logo mb-8 h-14 w-auto self-start object-contain lg:hidden" />
            <h1 className="text-page-title text-on-surface">{title}</h1>
            <p className="mt-2 text-sm text-on-surface-variant">{subtitle}</p>
            <div className="mt-8 w-full">{children}</div>
          </div>
          {footer && <div className="mt-6 text-center">{footer}</div>}
          <nav aria-label="Legal" className="mt-6 flex justify-center gap-4 text-xs text-on-surface-variant">
            <Link to="/privacy" className="hover:text-on-surface">Privacy</Link>
            <Link to="/terms" className="hover:text-on-surface">Terms</Link>
          </nav>
        </main>
      </div>
    </div>
  )
}

export default AuthLayout
