import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import AuthDecor from './AuthDecor'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
  /** Decorative glyph shown after the title; hidden from the accessible name. */
  titleAccessory?: string
}

/**
 * Centered, card-less auth layout: soft backdrop, the logo top-left, the form
 * in the middle and product cards peeking in from the screen edges.
 */
const TICKER = ['Attendance', 'Leave', 'Payroll', 'Projects', 'Chat', 'Assets', 'Invoicing', 'Onboarding', 'Policies', 'Shifts']

const AuthLayout = ({ title, subtitle, children, footer, titleAccessory }: AuthLayoutProps) => {
  return (
    <div className="relative flex min-h-full flex-col overflow-hidden bg-surface-container-low">
      {/* Slowly drifting light, so the backdrop is never fully still */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="auth-drift absolute -left-24 top-[-10%] h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl" style={{ '--dx': '60px', '--dy': '40px', '--dur': '20s' } as CSSProperties} />
        <div className="auth-drift absolute -right-24 bottom-[-12%] h-[30rem] w-[30rem] rounded-full bg-tertiary/15 blur-3xl" style={{ '--dx': '-50px', '--dy': '-30px', '--dur': '24s', '--delay': '-6s' } as CSSProperties} />
        <div className="auth-drift absolute left-[38%] top-[55%] h-80 w-80 rounded-full bg-on-surface/5 blur-3xl" style={{ '--dx': '30px', '--dy': '-40px', '--dur': '28s', '--delay': '-12s' } as CSSProperties} />
        {/* Fine dot grid that fades out toward the edges */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: 'radial-gradient(color-mix(in srgb, var(--color-on-surface) 14%, transparent) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'radial-gradient(ellipse 55% 50% at 50% 50%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 55% 50% at 50% 50%, black, transparent 75%)',
          }}
        />
      </div>
      <AuthDecor />

      <header className="relative px-5 pt-5 sm:px-8 sm:pt-7">
        <img src={logo} alt="BIGWIGS WORKOS Logo" width={274} height={128} decoding="async" className="app-logo h-16 w-auto object-contain sm:h-20 lg:h-24" />
      </header>

      <main className="relative flex flex-1 flex-col items-center justify-center px-5 py-8 sm:px-8">
        <div className="w-full max-w-sm">
          <h1 style={{ '--i': 0 } as CSSProperties} className="auth-rise text-center font-heading text-[28px] font-bold leading-tight tracking-tight text-on-surface">
            {title}
            {titleAccessory && <span aria-hidden="true"> {titleAccessory}</span>}
          </h1>
          <p style={{ '--i': 1 } as CSSProperties} className="auth-rise mx-auto mt-2 max-w-sm text-center text-sm text-on-surface-variant sm:text-base">{subtitle}</p>
          <div style={{ '--i': 2 } as CSSProperties} className="auth-rise mt-6 w-full">{children}</div>
          {footer && <div style={{ '--i': 3 } as CSSProperties} className="auth-rise mt-5 text-center text-sm text-on-surface-variant sm:text-base">{footer}</div>}
        </div>
      </main>

      <footer className="relative flex flex-col items-center gap-3 px-5 pb-6 text-center sm:pb-8">
        <p className="text-sm text-on-surface-variant">One workspace for the whole company</p>
        <div
          className="w-full max-w-2xl overflow-hidden"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)' }}
        >
          <div className="auth-ticker flex w-max gap-10 font-heading text-lg font-bold tracking-tight text-on-surface-variant/50">
            {[...TICKER, ...TICKER].map((word, index) => (
              <span key={`${word}-${index}`}>{word}</span>
            ))}
          </div>
        </div>
        <nav aria-label="Legal" className="flex items-center justify-center gap-3 text-xs text-on-surface-variant">
          <Link to="/privacy" className="rounded px-1 transition-colors hover:text-primary hover:underline">Privacy Policy</Link>
          <span aria-hidden="true" className="h-3 w-px bg-border-base" />
          <Link to="/terms" className="rounded px-1 transition-colors hover:text-primary hover:underline">Terms of Service</Link>
        </nav>
      </footer>
    </div>
  )
}

export default AuthLayout
