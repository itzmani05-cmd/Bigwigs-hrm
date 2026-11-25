import SegmentedControl from '@/shared/components/anim/SegmentedControl'
import { TABS, type Tab } from '@/features/assets/types'

interface AssetTabsBarProps {
  tab: Tab
  onChange: (tab: Tab) => void
  /** Badge counts per tab (e.g. pending requests). */
  counts?: Partial<Record<Tab, number>>
  hiddenTabs?: Tab[]
}

const AssetTabsBar = ({ tab, onChange, counts, hiddenTabs = [] }: AssetTabsBarProps) => (
  <SegmentedControl
    ariaLabel="Asset views"
    value={tab}
    onChange={onChange}
    options={TABS.filter((t) => !hiddenTabs.includes(t)).map((t) => ({
      id: t,
      label: t === 'All Assets' ? 'All' : t,
      count: counts?.[t],
      accentCount: t === 'Requests',
    }))}
  />
)

export default AssetTabsBar
