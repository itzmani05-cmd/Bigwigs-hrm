import {
  BarChart3,
  BookOpen,
  Box,
  FileText,
  Headphones,
  Info,
  Layers,
  Leaf,
  ShieldCheck,
  UserPlus,
  UserRound,
  UsersRound,
  Zap,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import building from '@/assets/loginBuilding.webp'
import AppFooter from '@/shared/components/ui/AppFooter'
import Brand from '@/shared/components/ui/Brand'

interface AuthLayoutProps {
  title: ReactNode
  subtitle?: ReactNode
  children: ReactNode
}

const COMPANY_SITE = 'https://www.bigwigstech.com'
const CONTACT_PAGE = `${COMPANY_SITE}/contact`
const CAREERS_PAGE = `${COMPANY_SITE}/careers`

const MODULES = [
  { icon: UsersRound, name: 'HRM', lines: ['Attendance, Leave,', 'Payroll & Profile'] },
  { icon: Layers, name: 'Projects', lines: ['Allocation, Tasks,', 'Progress & Reports'] },
  { icon: Box, name: 'Assets', lines: ['Equipment, Requests', '& Returns'] },
  { icon: FileText, name: 'Policies', lines: ['Company Policies,', 'Guidelines & Resources'] },
]

const HIGHLIGHTS = [
  { icon: ShieldCheck, name: 'Secure & Compliant', text: 'Role-based access to company data' },
  { icon: Zap, name: 'Single Access', text: 'All your work tools in one place' },
  { icon: BarChart3, name: 'Stay Productive', text: 'Track, collaborate and deliver' },
  { icon: Leaf, name: 'Self-service', text: 'Leave, payslips and your profile' },
]

const TABS = [
  { to: '/login', label: 'Employee Login', icon: UserRound },
  { to: '/signup', label: 'Employee Sign Up', icon: UserPlus },
]

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * The signed-out pages: a header with the brand and help links, a welcome column with the product
 * tiles, the building, the form card on the right (with Login / Sign Up tabs on those two pages)
 * and a strip of highlights. Styled by the auth-* classes in theme.css.
 */
const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
  const reduce = useReducedMotion()
  const { pathname } = useLocation()
  const tabbed = TABS.some((tab) => tab.to === pathname)
  // Login has its own link style; the tabbed pages have a taller header and a shorter footer.
  const isLogin = pathname === '/login'
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  })

  return (
    <div
      className={`auth-page auth-screen relative flex h-full flex-col ${tabbed ? 'is-tabbed' : ''} ${isLogin ? 'is-login' : ''}`}
    >
      <header className="auth-header flex shrink-0 items-center justify-between gap-4">
        <Brand fullLogo={tabbed} />
        <nav aria-label="Help" className="auth-help hidden items-center md:flex">
          <a href={COMPANY_SITE} target="_blank" rel="noreferrer" className="auth-help-link">
            <Info aria-hidden="true" /> About Bigwigs
          </a>
          <a href={CONTACT_PAGE} target="_blank" rel="noreferrer" className="auth-help-link">
            <BookOpen aria-hidden="true" /> Help &amp; Support
          </a>
          <a href={CAREERS_PAGE} target="_blank" rel="noreferrer" className="auth-help-link is-primary">
            <Headphones aria-hidden="true" /> Contact HR
          </a>
        </nav>
      </header>

      <div className="auth-stage relative flex flex-1 flex-col justify-center">
        {/* Decorative: the building from the design, melting into the sky behind the welcome column and the card. */}
        <div className="auth-scene" aria-hidden="true">
          <img src={building} alt="" width={476} height={695} decoding="async" />
        </div>
        <div className="auth-frame relative">
          <motion.section {...enter(0.05)} className="auth-card relative flex w-full flex-col">
            {tabbed && (
              <nav aria-label="Account access" className="auth-tabs grid grid-cols-2">
                {TABS.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    aria-current={pathname === to ? 'page' : undefined}
                    className="auth-tab flex items-center justify-center"
                  >
                    <Icon strokeWidth={1.9} className="shrink-0" aria-hidden="true" />
                    {label}
                  </Link>
                ))}
              </nav>
            )}
            <h1 className="auth-title text-center">{title}</h1>
            {subtitle && <p className="auth-subtitle text-center">{subtitle}</p>}
            <div className="auth-body mx-auto w-full">{children}</div>
          </motion.section>

          <motion.aside {...enter(0.15)} className="auth-welcome relative flex min-w-0 flex-col">
            <h2 className="auth-hero">
              Welcome to{' '}
              <span className="block">
                BIGWIGS <span className="auth-keyword">WorkOS</span>
              </span>
            </h2>
            <p className="auth-tagline">One Team. One Workplace. One Experience.</p>
            <p className="auth-intro">
              A unified digital workspace for Bigwigs employees to work, collaborate and grow.
            </p>
            <ul className="auth-features grid w-full grid-cols-1 text-left sm:grid-cols-2">
              {MODULES.map(({ icon: Icon, name, lines }) => (
                <li key={name} className="auth-feature flex items-start">
                  <Icon strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span className="auth-feature-body min-w-0">
                    <span className="auth-feature-name block">{name}</span>
                    <span className="auth-feature-text block">
                      <span className="block">{lines[0]}</span> <span className="block">{lines[1]}</span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>

      <ul className="auth-strip grid shrink-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map(({ icon: Icon, name, text }) => (
          <li key={name} className="auth-highlight flex items-center lg:justify-center">
            <Icon strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              <span className="auth-highlight-name block">{name}</span>
              <span className="auth-highlight-text block">{text}</span>
            </span>
          </li>
        ))}
      </ul>

      {tabbed ? (
        <footer className="app-footer auth-footer flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center">
          <span>© {new Date().getFullYear()} Bigwigs Technologies Private Limited</span>
          <Link to="/privacy" className="app-footer-link">
            Privacy Policy
          </Link>
          <Link to="/terms" className="app-footer-link">
            Terms &amp; Conditions
          </Link>
        </footer>
      ) : (
        <AppFooter>
          <Link to="/privacy" className="app-footer-link">
            Privacy Policy
          </Link>
          <Link to="/terms" className="app-footer-link">
            Terms &amp; Conditions
          </Link>
        </AppFooter>
      )}
    </div>
  )
}

export default AuthLayout
