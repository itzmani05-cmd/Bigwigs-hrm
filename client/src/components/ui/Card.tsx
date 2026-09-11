import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export const Card = ({ children, className, ...props }: CardProps) => (
  <div
    className={`rounded-xl border border-border-base bg-surface-container-lowest p-5 shadow-sm ${className ?? ''}`}
    {...props}
  >
    {children}
  </div>
)

export const CardHeader = ({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) => (
  <div className="mb-4 flex items-start justify-between gap-3">
    <div>
      <h2 className="text-base font-bold text-on-surface">{title}</h2>
      {subtitle && <p className="mt-0.5 text-sm text-on-surface-variant">{subtitle}</p>}
    </div>
    {action}
  </div>
)
