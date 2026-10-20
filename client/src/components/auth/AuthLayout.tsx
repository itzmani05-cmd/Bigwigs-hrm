import type { ReactNode } from 'react'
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
      <main className="w-full max-w-md">
        <div className="flex flex-col items-center rounded-xl border border-border-base bg-surface p-8 shadow-sm md:p-10">
          <img src={logo} alt="BIGWIGS WORKOS Logo" width={274} height={128} decoding="async" className="app-logo mb-6 h-16 w-auto object-contain" />
          <h1 className="text-page-title text-center text-on-surface">{title}</h1>
          <p className="mt-2 text-center text-sm text-on-surface-variant">{subtitle}</p>
          <div className="mt-8 w-full">{children}</div>
        </div>
        {footer && <div className="mt-8 text-center">{footer}</div>}
      </main>
    </div>
  )
}

export default AuthLayout
