import type { ReactNode } from 'react'

export const Field = ({
  label,
  required,
  error,
  className = '',
  children,
}: {
  label: string
  required?: boolean
  error?: string
  className?: string
  children: ReactNode
}) => (
  <label className={`block ${className}`}>
    <span className="ui-label mb-1.5 block text-[13px] font-semibold text-on-surface">
      {label} {required && <span className="text-danger-text">*</span>}
    </span>
    {children}
    {error && (
      <span role="alert" className="mt-1 block text-xs text-danger-text">
        {error}
      </span>
    )}
  </label>
)

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="ui-section-title mb-3 text-[13px] font-semibold text-on-surface-variant">{children}</h3>
)

export const primaryButton =
  'ui-btn-cta inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-60'

export const ghostButton =
  'ui-btn ui-btn-secondary inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-on-surface-variant transition hover:bg-page disabled:opacity-60'
