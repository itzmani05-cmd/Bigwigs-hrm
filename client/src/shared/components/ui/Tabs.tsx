import SegmentedControl from '@/shared/components/anim/SegmentedControl'
interface TabsProps<T extends string> {
  tabs: ReadonlyArray<{ id: T; label: string; count?: number }>
  value: T
  onChange: (id: T) => void
  className?: string
  /** `pill`: a rounded segmented control, for tabs that sit inside a toolbar. */
  variant?: 'underline' | 'pill'
}

/** The app's one tab style: label on a bottom rule, with a thick underline on the active tab. */
const Tabs = <T extends string>({ tabs, value, onChange, className = '', variant = 'underline' }: TabsProps<T>) =>
  variant === 'pill' ? (
    <SegmentedControl
      shape="rounded"
      ariaLabel="Sections"
      className={`inline-flex ${className}`}
      options={tabs.map((tab) => ({ id: tab.id, label: tab.label, count: tab.count }))}
      value={value}
      onChange={onChange}
    />
  ) : (
    <div
      role="tablist"
      className={`ui-tabbar flex gap-1 overflow-x-auto overflow-y-hidden border-b border-border-base ${className}`}
    >
      {tabs.map((tab) => {
        const active = value === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`ui-tabbar-tab -mb-px whitespace-nowrap rounded-t-control border-b-[3px] px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
              active
                ? 'border-tertiary text-primary'
                : 'border-transparent text-on-surface-variant hover:bg-tertiary-fixed hover:text-on-surface'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={`ui-tab-count ml-2 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
                  active ? 'bg-tertiary/20 text-primary' : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )

export default Tabs
