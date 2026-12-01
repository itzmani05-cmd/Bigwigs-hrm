import { createContext, useContext, type ReactNode } from 'react'

interface PageHeaderProps {
  title: ReactNode
  subtitle?: ReactNode
  /** Buttons/controls on the right. */
  actions?: ReactNode
  /** Large, light title with no rule underneath: the redesigned list and form pages. */
  display?: boolean
}

/** A tab bar a parent page hands to the PageHeader of the page it hosts, so the tabs sit under the title. */
const PageTabsContext = createContext<ReactNode>(null)

/** The one page-title layout: h1 + subtitle on the left, actions on the right (tabs underneath when hosted). */
const PageHeader = ({ title, subtitle, actions, display = false }: PageHeaderProps) => {
  const tabs = useContext(PageTabsContext)
  return (
    <div>
      <header
        className={`flex flex-col gap-3 sm:flex-row ${display ? 'sm:items-end' : 'sm:items-start'} sm:justify-between ${
          display ? '' : tabs ? 'pb-4' : 'border-b border-border-base pb-5'
        }`}
      >
        <div className="min-w-0">
          <h1
            className={
              display
                ? 'page-title text-[32px] font-medium leading-[1.1] tracking-[-0.025em] text-on-surface sm:text-[40px]'
                : 'page-title text-page-title text-on-surface'
            }
          >
            {title}
          </h1>
          {subtitle && (
            <p className={`mt-1.5 text-sm ${display ? 'text-ink-3' : 'text-on-surface-variant'}`}>{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </header>
      {tabs}
    </div>
  )
}

export default PageHeader
