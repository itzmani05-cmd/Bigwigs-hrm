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
    <div className="relative flex min-h-full items-center justify-center overflow-hidden bg-surface-container-low">
      {/* Layered backdrop: brand mesh gradient with flowing waves along the bottom */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-primary-fixed via-surface-container-lowest to-secondary-fixed/60" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 50% 55% at 0% 0%, color-mix(in srgb, var(--color-primary) 18%, transparent), transparent 70%)',
            'radial-gradient(ellipse 45% 50% at 100% 100%, color-mix(in srgb, var(--color-secondary) 20%, transparent), transparent 70%)',
            'radial-gradient(ellipse 35% 40% at 100% 0%, color-mix(in srgb, var(--color-primary) 10%, transparent), transparent 70%)',
          ].join(','),
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] w-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <path
          className="auth-wave"
          d="M0 220 C240 140 480 140 720 210 C960 280 1200 280 1440 190 L1440 440 L0 440 Z"
          fill="var(--color-primary)"
          fillOpacity="0.07"
        />
        <path
          className="auth-wave auth-wave-2"
          d="M0 270 C260 200 520 210 760 270 C1000 330 1240 320 1440 250 L1440 440 L0 440 Z"
          fill="var(--color-secondary)"
          fillOpacity="0.09"
        />
        <path
          className="auth-wave auth-wave-3"
          d="M0 330 C300 280 560 290 800 330 C1040 370 1260 360 1440 320 L1440 440 L0 440 Z"
          fill="var(--color-primary)"
          fillOpacity="0.08"
        />
      </svg>
      {/* Soft light pool behind the content so the form and screenshots stay crisp */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-3xl" />
      <div className="auth-enter relative grid w-full p-0 lg:h-[110vh] lg:grid-cols-[1.1fr_1fr] lg:p-4">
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

        <aside className="relative hidden flex-col items-center justify-center px-6 py-4 lg:order-1 lg:flex">
          <div className="relative w-full">
            <AuthShowcase />
          </div>
        </aside>
      </div>
    </div>
  )
}

export default AuthLayout
