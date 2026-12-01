import { MY_ASSETS_TABS, type MyAssetsTab } from '@/features/assets/types/mine'

/** Pill tabs; `counts` adds a small number beside a tab (how many assets / requests there are). */
const MyAssetsTabsBar = ({
  tab,
  onChange,
  counts = {},
}: {
  tab: MyAssetsTab
  onChange: (tab: MyAssetsTab) => void
  counts?: Partial<Record<MyAssetsTab, number>>
}) => (
  <div role="tablist" className="ui-tabs inline-flex max-w-full gap-1 overflow-x-auto rounded-[14px] bg-page p-1">
    {MY_ASSETS_TABS.map((t) => {
      const active = tab === t
      const count = counts[t]
      return (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(t)}
          className={`ui-segment flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] px-4 text-sm font-semibold transition-colors duration-150 ${
            active
              ? 'bg-surface-container-lowest text-on-surface shadow-[0_1px_2px_rgba(20,22,26,0.06)]'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          {t}
          {count !== undefined && count > 0 && (
            <span
              className={`ui-tab-count rounded-full px-1.5 py-px text-[11px] font-semibold tabular-nums ${active ? 'bg-sidebar-active text-sidebar-accent' : 'bg-surface-container text-on-surface-variant'}`}
            >
              {count}
            </span>
          )}
        </button>
      )
    })}
  </div>
)

export default MyAssetsTabsBar
