import { useRef, type HTMLAttributes, type ReactNode } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

// Tailwind can't decide between two padding utilities on one element (the
// later one in the stylesheet wins, not the later one in the class string),
// so the default padding is only added when the caller didn't pass its own.
const HAS_PADDING = /(^|\s)p[xytrbl]?-/

export const Card = ({ children, className = '', ...props }: CardProps) => {
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveal(ref)
  return (
    <div
      ref={ref}
      className={`rounded-surface border border-border-base bg-surface-container-lowest shadow-sm ${HAS_PADDING.test(className) ? '' : 'p-5'} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardHeader = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) => (
  <div className="mb-5 flex items-start justify-between gap-3">
    <div>
      <h2 className="text-base font-semibold tracking-tight text-on-surface">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-on-surface-variant">{subtitle}</p>}
    </div>
    {action}
  </div>
)
