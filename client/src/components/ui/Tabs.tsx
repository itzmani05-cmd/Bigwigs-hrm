interface TabsProps<T extends string> {
  tabs: ReadonlyArray<{ id: T; label: string }>
  value: T
  onChange: (id: T) => void
  className?: string
}

/** The app's one tab style: underlined labels on a bottom rule. */
const Tabs = <T extends string>({ tabs, value, onChange, className = '' }: TabsProps<T>) => (
  <div role="tablist" className={`flex gap-1 overflow-x-auto border-b border-border-base ${className}`}>
    {tabs.map((tab) => (
      <button
        key={tab.id}
        type="button"
        role="tab"
        aria-selected={value === tab.id}
        onClick={() => onChange(tab.id)}
        className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${
          value === tab.id
            ? 'border-primary text-primary'
            : 'border-transparent text-on-surface-variant hover:text-on-surface'
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
)

export default Tabs
