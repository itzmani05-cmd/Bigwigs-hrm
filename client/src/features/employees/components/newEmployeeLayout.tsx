import { Lock } from 'lucide-react'
import type { ReactNode } from 'react'

export const fieldClass =
  'h-12 w-full rounded-[14px] border border-border-base bg-header px-4 text-sm text-on-surface transition-colors placeholder:text-outline hover:border-outline focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active'

export const Field = ({
  label,
  required,
  error,
  hint,
  className = '',
  children,
}: {
  label: string
  required?: boolean
  error?: string
  hint?: ReactNode
  className?: string
  children: ReactNode
}) => (
  <label className={`block ${className}`}>
    <span className="mb-1.5 block text-sm font-semibold text-on-surface">
      {label}
      {required && <span className="text-danger-text"> *</span>}
    </span>
    {children}
    {error ? (
      <span className="mt-1.5 block text-xs text-danger-text">{error}</span>
    ) : (
      hint && <span className="mt-1.5 block text-xs text-ink-muted">{hint}</span>
    )}
  </label>
)

export const Section = ({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: typeof Lock
  title: string
  subtitle: string
  children: ReactNode
}) => (
  <section className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5 sm:p-6">
    <header className="mb-5 flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-sidebar-active text-sidebar-accent">
        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-base font-semibold leading-tight text-on-surface">{title}</h2>
        <p className="text-[13px] text-ink-muted">{subtitle}</p>
      </div>
    </header>
    {children}
  </section>
)
