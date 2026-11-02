import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck2, FolderKanban, ShieldCheck, Wallet } from 'lucide-react'
import logo from '../../assets/logo.webp'
import logoOnDark from '../../assets/logoOnDark.webp'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
}

const HIGHLIGHTS = [
  { icon: CalendarCheck2, title: 'Attendance & leave', text: 'Approve requests in a few clicks' },
  { icon: Wallet, title: 'Payroll & payslips', text: 'Always accurate, always on record' },
  { icon: FolderKanban, title: 'Projects & teams', text: 'Tasks, people and chat in one workspace' },
]

const AuthLayout = ({ title, subtitle, children, footer }: AuthLayoutProps) => {
  return (
    <div className="grid min-h-full lg:grid-cols-[1fr_1fr] xl:grid-cols-[5fr_4fr]">
      <aside
        className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-sidebar via-sidebar to-[#12305c] p-14 text-sidebar-text lg:flex"
        aria-hidden="true"
      >
        <span className="pointer-events-none absolute inset-0 text-white opacity-[0.06] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <span className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-primary-container opacity-30 blur-3xl" />
        <span className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-sidebar-accent opacity-15 blur-3xl" />

        <img src={logoOnDark} alt="" width={274} height={128} decoding="async" className="relative h-14 w-auto self-start object-contain" />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-sidebar-text-strong">
            <span className="h-1.5 w-1.5 rounded-full bg-sidebar-accent" />
            HR, payroll &amp; projects
          </span>
          <p className="mt-5 max-w-md text-[34px] font-semibold leading-[42px] tracking-tight text-sidebar-text-strong">
            Everything your people team does, in one place.
          </p>
          <ul className="mt-10 max-w-md space-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, title: itemTitle, text }) => (
              <li
                key={itemTitle}
                className="flex items-center gap-4 rounded-surface border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary-container/25 text-sidebar-text-strong ring-1 ring-white/10">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-sidebar-text-strong">{itemTitle}</span>
                  <span className="block text-sm text-sidebar-text">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center justify-between text-xs text-sidebar-muted">
          <p>© {new Date().getFullYear()} Bigwigs WorkOS</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} />
            Secure, encrypted sign-in
          </p>
        </div>
      </aside>

      <div className="flex min-h-full flex-col items-center justify-center bg-surface-container-lowest p-4 md:p-margin-page lg:bg-surface-container-lowest">
        <main className="auth-enter w-full max-w-md">
          <div className="flex flex-col rounded-surface border border-border-base bg-surface-container-lowest p-8 shadow-xl shadow-black/5 md:p-10 lg:border-transparent lg:shadow-none lg:px-0">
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
