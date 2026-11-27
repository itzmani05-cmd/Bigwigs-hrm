import type { AssetStatusCounts } from '@/features/assets/api/assets'
import StatStrip from '@/shared/components/ui/StatStrip'
import { STATUS_COLOR } from '@/features/assets/constants'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

const AssetStatsRow = ({ counts }: { counts: AssetStatusCounts | undefined }) => {
  const total = counts?.ALL ?? 0
  const assigned = counts?.ASSIGNED ?? 0
  const inStock = counts?.IN_STOCK ?? 0
  const maintenance = counts?.UNDER_MAINTENANCE ?? 0
  const retired = counts?.RETIRED ?? 0

  const segments = [
    { label: 'Assigned', value: assigned, color: STATUS_COLOR.ASSIGNED },
    { label: 'In stock', value: inStock, color: STATUS_COLOR.IN_STOCK },
    { label: 'Under maintenance', value: maintenance, color: STATUS_COLOR.UNDER_MAINTENANCE },
    { label: 'Retired', value: retired, color: STATUS_COLOR.RETIRED },
  ]

  return (
    <div>
      <StatStrip
        items={[
          {
            label: 'Total assets',
            value: total,
            note: retired > 0 ? `includes ${retired} retired` : 'across all categories',
          },
          {
            label: 'Assigned',
            dot: STATUS_COLOR.ASSIGNED,
            value: assigned,
            chip: total ? { text: `${pct(assigned, total)}%`, tone: 'neutral' } : undefined,
            note: assigned ? 'in use by employees' : 'none assigned',
          },
          {
            label: 'In stock',
            dot: STATUS_COLOR.IN_STOCK,
            value: inStock,
            chip: total ? { text: `${pct(inStock, total)}%`, tone: 'good' } : undefined,
            note: inStock ? 'ready to assign' : 'nothing in stock',
          },
          {
            label: 'Maintenance',
            dot: STATUS_COLOR.UNDER_MAINTENANCE,
            value: maintenance,
            chip: maintenance > 0 ? { text: `${pct(maintenance, total)}%`, tone: 'warn' } : undefined,
            note: maintenance ? 'with the vendor' : 'nothing under repair',
          },
        ]}
      />
      {total > 0 && (
        <div
          className="mt-3 flex h-1.5 gap-0.5 overflow-hidden rounded-full"
          role="img"
          aria-label={segments.map((segment) => `${segment.value} ${segment.label.toLowerCase()}`).join(', ')}
        >
          {segments
            .filter((segment) => segment.value > 0)
            .map((segment, index) => (
              <GrowBar
                key={segment.label}
                className="h-full"
                style={{ flexGrow: segment.value, backgroundColor: segment.color }}
                title={`${segment.label}: ${segment.value}`}
                delay={index * 0.12}
              />
            ))}
        </div>
      )}
    </div>
  )
}

export default AssetStatsRow
