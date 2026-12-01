import { Box, FileText, Layers, LogIn, ShieldCheck, UserPlus, UserRound, UsersRound, Zap } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import building from '@/assets/loginBuilding.webp'
import AppFooter from '@/shared/components/ui/AppFooter'
import Brand from '@/shared/components/ui/Brand'

interface AuthLayoutProps {
  title: ReactNode
  subtitle: ReactNode
  children: ReactNode
  /** Tighter vertical spacing so a longer form still fits one screen on desktop. */
  compact?: boolean
}

const MODULES = [
  { icon: UsersRound, name: 'HRM', text: 'Attendance, leave, payroll and your profile' },
  { icon: Layers, name: 'Projects', text: 'Allocation, tasks, progress and reports' },
  { icon: Box, name: 'Assets', text: 'Equipment assigned to you and your requests' },
  { icon: FileText, name: 'Policies', text: 'Company policies, guidelines and resources' },
]

const HIGHLIGHTS = [
  { icon: ShieldCheck, name: 'Secure & Compliant', text: 'Role-based access to company data' },
  { icon: Zap, name: 'Single Access', text: 'All your work tools in one place' },
  { icon: UserRound, name: 'Self-service', text: 'Leave, payslips and profile in one place' },
]

const TABS = [
  { to: '/login', label: 'Employee Login', icon: LogIn },
  { to: '/signup', label: 'Employee Sign Up', icon: UserPlus },
]

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * The signed-out pages: a header with the brand, a welcome column with the product tiles, the
 * form card on the right (with Login / Sign Up tabs on those two pages) and a strip of highlights.
 * Styled by the auth-* classes in theme.css.
 */
const AuthLayout = ({ title, subtitle, children, compact = false }: AuthLayoutProps) => {
  const reduce = useReducedMotion()
  const { pathname } = useLocation()
  const tabbed = TABS.some((tab) => tab.to === pathname)
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  })
  const legalLinks = (
    <>
      <Link to="/privacy" className="auth-header-link">
        Privacy Policy
      </Link>
      <Link to="/terms" className="auth-header-link">
        Terms of Service
      </Link>
    </>
  )

  return (
    <div className="auth-page relative flex h-full flex-col overflow-y-auto overflow-x-hidden">
      <header className="auth-header flex shrink-0 items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <Brand />
        <nav aria-label="Legal" className="hidden items-center gap-5 sm:flex">
          {legalLinks}
        </nav>
      </header>

      <div
        className={`relative mx-auto grid w-full max-w-[1320px] flex-1 content-center items-center gap-8 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-12 lg:px-12 ${compact ? 'lg:py-4' : 'lg:py-8'}`}
      >
        {/* Decorative: sits between the welcome column and the form, behind both. */}
        <img
          src={building}
          alt=""
          width={293}
          height={694}
          decoding="async"
          className="auth-building hidden xl:block"
        />
        <motion.section {...enter(0.05)} className="auth-card relative flex w-full flex-col p-5 sm:p-7 lg:order-2">
          {tabbed && (
            <nav aria-label="Account access" className="auth-tabs mb-5 grid grid-cols-2 gap-1.5">
              {TABS.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  aria-current={pathname === to ? 'page' : undefined}
                  className="auth-tab flex items-center justify-center gap-2"
                >
                  <Icon size={17} strokeWidth={1.9} className="shrink-0" aria-hidden="true" />
                  {label}
                </Link>
              ))}
            </nav>
          )}
          <h1 className="auth-title text-center">{title}</h1>
          <p className="auth-subtitle mx-auto mt-1.5 max-w-sm text-center">{subtitle}</p>
          <div className={`mx-auto w-full max-w-sm ${compact ? 'mt-4' : 'mt-5'}`}>{children}</div>
          {/* The header has these from the sm breakpoint up. */}
          <nav aria-label="Legal links" className="mt-5 flex items-center justify-center gap-5 sm:hidden">
            {legalLinks}
          </nav>
        </motion.section>

        <motion.aside
          {...enter(0.15)}
          className="relative flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left"
        >
          <span className="auth-chip">Employee Portal</span>
          <h2 className="auth-hero mt-4">
            Welcome to{' '}
            <span className="block">
              BIGWIGS <span className="auth-keyword">WorkOS</span>
            </span>
          </h2>
          <p className="auth-tagline mt-3">One Team. One Workplace. One Experience.</p>
          <p className="auth-intro mt-2 max-w-md">
            A unified digital workspace for Bigwigs employees to work, collaborate and grow.
          </p>
          <ul className="mt-6 grid w-full max-w-lg grid-cols-1 gap-3 text-left sm:grid-cols-2">
            {MODULES.map(({ icon: Icon, name, text }) => (
              <li key={name} className="auth-feature flex items-start gap-3.5 p-4">
                <Icon size={26} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                <span className="min-w-0 pr-5">
                  <span className="auth-feature-name block">{name}</span>
                  <span className="auth-feature-text mt-0.5 block">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>

      <ul className="auth-strip grid shrink-0 grid-cols-1 gap-4 px-4 py-4 sm:grid-cols-3 sm:px-8 lg:px-12">
        {HIGHLIGHTS.map(({ icon: Icon, name, text }) => (
          <li key={name} className="auth-highlight flex items-center gap-3 sm:justify-center">
            <Icon size={24} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              <span className="auth-highlight-name block">{name}</span>
              <span className="auth-highlight-text block">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <AppFooter />
    </div>
  )
}

export default AuthLayout
