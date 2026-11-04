import { MY_ASSETS_TABS, type MyAssetsTab } from './types'

const MyAssetsTabsBar = ({ tab, onChange }: { tab: MyAssetsTab; onChange: (tab: MyAssetsTab) => void }) => (
  <div className="flex items-center gap-1 overflow-x-auto overflow-y-hidden border-b border-border-base">
    {MY_ASSETS_TABS.map((t) => (
      <button
        key={t}
        type="button"
        onClick={() => onChange(t)}
        className={`shrink-0 border-b-2 px-3 py-2.5 text-sm font-semibold transition ${
          tab === t ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
        }`}
      >
        {t}
      </button>
    ))}
  </div>
)

export default MyAssetsTabsBar
