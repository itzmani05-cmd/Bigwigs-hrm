import { TABS, type Tab } from './types'

interface AssetTabsBarProps {
  tab: Tab
  onChange: (tab: Tab) => void
  /** Badge counts per tab (e.g. pending requests). */
  counts?: Partial<Record<Tab, number>>
  hiddenTabs?: Tab[]
}

const AssetTabsBar = ({ tab, onChange, counts, hiddenTabs = [] }: AssetTabsBarProps) => (
  <div className="flex items-center gap-1 overflow-x-auto overflow-y-hidden border-b border-border-base">
    {TABS.filter((t) => !hiddenTabs.includes(t)).map((t) => (
      <button
        key={t}
        type="button"
        onClick={() => onChange(t)}
        className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-semibold transition ${
          tab === t ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
        }`}
      >
        {t}
        {counts?.[t] !== undefined && (
          <span className="rounded-full bg-surface-container-high px-1.5 text-xs font-semibold text-on-surface-variant">
            {counts[t]}
          </span>
        )}
      </button>
    ))}
  </div>
)

export default AssetTabsBar
