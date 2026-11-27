import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import DateBadge, { type DateBadgeAccent } from './DateBadge'

interface EntryRowProps {
  date: Date
  accent?: DateBadgeAccent
  title: string
  badgeLabel: string
  badgeClass: string
  trailing?: ReactNode
}

const EntryRow = ({ date, accent, title, badgeLabel, badgeClass, trailing }: EntryRowProps) => (
  <div className="flex items-center gap-3 rounded-control bg-bg-subtle p-3 transition-colors hover:bg-surface-container-low">
    <DateBadge date={date} accent={accent} />
    <div className="min-w-0 flex-1">
      <p className="truncate text-body-semibold text-on-surface">{title}</p>
      <span
        className={`mt-1 inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${badgeClass}`}
      >
        {badgeLabel}
      </span>
    </div>
    {trailing ?? (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
        <ChevronRight size={16} />
      </span>
    )}
  </div>
)

export default EntryRow
