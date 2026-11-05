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
    <div className="relative flex min-h-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#e8f0ff] via-[#f4f7fd] to-[#dbe6ff] p-4 md:p-8">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#015fff]/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-[#0c1d37]/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute right-1/4 top-10 h-48 w-48 rounded-full bg-[#a9c4ff]/40 blur-2xl" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(#0052e0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,transparent_35%,black_100%)]"
        aria-hidden="true"
      />
      <div className="auth-enter relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-surface-container-lowest shadow-2xl shadow-[#0c1d37]/20 lg:grid-cols-[5fr_6fr]">
        <aside
          className="relative hidden flex-col justify-between overflow-hidden rounded-r-[2.5rem] bg-gradient-to-br from-[#0c1d37] via-[#0a3a99] to-[#015fff] p-10 text-white lg:flex"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -left-16 top-1/2 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative">
            <img src={logoOnDark} alt="" width={274} height={128} decoding="async" className="h-14 w-auto object-contain" />
            <span className="mt-8 block h-1 w-12 rounded-full bg-[#7fb0ff]" />
            <h2 className="mt-5 text-[34px] font-bold leading-[1.15] tracking-tight">
              One workspace for your{' '}
              <span className="bg-gradient-to-r from-[#a9c4ff] to-white bg-clip-text text-transparent">people</span> and{' '}
              <span className="bg-gradient-to-r from-[#a9c4ff] to-white bg-clip-text text-transparent">projects</span>.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/80">
              Everything your team needs to work smarter, together, in one place.
            </p>
          </div>

          <div className="relative mt-8">
            <LoginAnimation />
          </div>
        </aside>

        <main className="flex flex-col justify-center px-6 py-10 sm:px-12 md:px-16">
          <img src={logo} alt="BIGWIGS WORKOS Logo" width={274} height={128} decoding="async" className="app-logo mb-6 h-14 w-auto self-start object-contain lg:hidden" />
          <h1 className="text-2xl font-semibold tracking-tight text-on-surface">{title}</h1>
          <p className="mt-1.5 text-sm text-on-surface-variant">{subtitle}</p>
          <div className="mt-7 w-full">{children}</div>
          {footer && <div className="mt-6 text-center">{footer}</div>}
          <nav aria-label="Legal" className="mt-8 flex items-center justify-center gap-3 text-xs text-on-surface-variant">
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
