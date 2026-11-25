import { MONTHS } from '@/features/dashboard/utils/dashboardDate'

export type DateBadgeAccent = 'primary' | 'secondary'

const ACCENT_CLASS: Record<DateBadgeAccent, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
}

const DateBadge = ({ date, accent = 'primary' }: { date: Date; accent?: DateBadgeAccent }) => (
  <div className="flex w-14 shrink-0 flex-col overflow-hidden rounded-control border border-border-base">
    <div className={`px-1.5 py-1 text-center ${ACCENT_CLASS[accent]}`}>
      <span className="text-[11px] font-bold uppercase tracking-wide text-on-primary">{MONTHS[date.getMonth()]}</span>
    </div>
    <div className="flex items-center justify-center bg-surface py-1.5">
      <span className="text-base font-bold text-on-surface">{date.getDate().toString().padStart(2, '0')}</span>
    </div>
  </div>
)

export default DateBadge
