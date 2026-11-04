import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: ReactNode
  subtitle?: ReactNode
  /** Buttons/controls on the right. */
  actions?: ReactNode
  /** Optional trail above the title (module sub-pages and detail pages). */
  breadcrumb?: ReactNode
}

/** The one page-title layout: h1 + subtitle on the left, actions on the right. */
const PageHeader = ({ title, subtitle, actions, breadcrumb }: PageHeaderProps) => (
  <header className="flex flex-col gap-3 border-b border-border-base pb-5 sm:flex-row sm:items-start sm:justify-between">
    <div className="min-w-0">
      {breadcrumb && <div className="mb-1">{breadcrumb}</div>}
      <h1 className="text-page-title text-on-surface">{title}</h1>
      {subtitle && <p className="mt-1.5 text-sm text-on-surface-variant">{subtitle}</p>}
    </div>
    {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
  </header>
)

export default PageHeader
