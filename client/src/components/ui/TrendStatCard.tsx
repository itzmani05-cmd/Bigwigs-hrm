import type { LucideIcon } from 'lucide-react'
import StatTile, { type StatTileTone, type TrendDirection } from './StatTile'

export type TrendStatTone = StatTileTone
export type { TrendDirection }

interface TrendStatCardProps {
  icon: LucideIcon
  tone: TrendStatTone
  label: string
  value: string
  trendDirection: TrendDirection
  trendValue: string
  note: string
  /** Colors the trend as this direction — for metrics where an increase is bad. */
  pillTone?: TrendDirection
}

/** StatTile with a trend line; kept as a named component for the billing pages. */
const TrendStatCard = ({ icon, tone, label, value, trendDirection, trendValue, note, pillTone }: TrendStatCardProps) => (
  <StatTile
    icon={icon}
    tone={tone}
    value={value}
    label={label}
    sublabel={note}
    trend={{ direction: trendDirection, value: trendValue, tone: pillTone }}
  />
)

export default TrendStatCard
