import type { ReactNode } from 'react'

interface TabsProps<T extends string> {
  tabs: ReadonlyArray<{ id: T; label: string; icon?: ReactNode }>
  value: T
  onChange: (id: T) => void
  className?: string
}

/** The app's one tab style: icon + label on a bottom rule, with a thick underline on the active tab. */
const Tabs = <T extends string>({ tabs, value, onChange, className = '' }: TabsProps<T>) => (
  <div role="tablist" className={`flex gap-1 overflow-x-auto overflow-y-hidden border-b border-border-base ${className}`}>
    {tabs.map((tab) => {
      const active = value === tab.id
      return (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(tab.id)}
          className={`-mb-px flex items-center gap-2 whitespace-nowrap rounded-t-control border-b-[3px] px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
            active
              ? 'border-primary text-primary'
              : 'border-transparent text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
          }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      )
    })}
  </div>
)

export default Tabs
