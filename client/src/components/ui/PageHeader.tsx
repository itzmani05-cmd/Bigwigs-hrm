import { createContext, useContext, type ReactNode } from 'react'

interface PageHeaderProps {
  title: ReactNode
  subtitle?: ReactNode
  /** Buttons/controls on the right. */
  actions?: ReactNode
  /** Optional trail above the title (module sub-pages and detail pages). */
  breadcrumb?: ReactNode
}

/** A tab bar a parent page hands to the PageHeader of the page it hosts, so the tabs sit under the title. */
export const PageTabsContext = createContext<ReactNode>(null)

/** The one page-title layout: h1 + subtitle on the left, actions on the right (tabs underneath when hosted). */
const PageHeader = ({ title, subtitle, actions, breadcrumb }: PageHeaderProps) => {
  const tabs = useContext(PageTabsContext)
  return (
    <div>
      <header
        className={`flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between ${tabs ? 'pb-4' : 'border-b border-border-base pb-5'}`}
      >
        <div className="min-w-0">
          {breadcrumb && <div className="mb-1">{breadcrumb}</div>}
          <h1 className="text-page-title text-on-surface">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-on-surface-variant">{subtitle}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </header>
      {tabs}
    </div>
  )
}

export default PageHeader
