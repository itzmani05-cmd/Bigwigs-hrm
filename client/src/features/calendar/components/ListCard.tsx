import { CalendarDays, ChevronRight, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ListCardProps {
  icon: LucideIcon
  iconClass: string
  title: string
  subtitle: string
  action?: ReactNode
  children: ReactNode
  footerCount: number
  footerNoun: string
  viewAllHref: string
}

const ListCard = ({
  icon: Icon,
  iconClass,
  title,
  subtitle,
  action,
  children,
  footerCount,
  footerNoun,
  viewAllHref,
}: ListCardProps) => (
  <div className="flex flex-col gap-4 rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${iconClass}`}>
          <Icon size={18} strokeWidth={1.75} />
        </span>
        <div>
          <h3 className="text-base font-bold text-on-surface">{title}</h3>
          <p className="mt-0.5 text-sm text-on-surface-variant">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>

    <div className="flex flex-col gap-2.5">{children}</div>

    <div className="flex items-center justify-between border-t border-dashed border-border-base pt-3 text-caption text-on-surface-variant">
      <span className="flex items-center gap-1.5">
        <CalendarDays size={14} className="text-outline" />
        Showing {footerCount} upcoming {footerNoun}
      </span>
      <Link to={viewAllHref} className="flex items-center gap-0.5 font-semibold text-primary hover:underline">
        View All
        <ChevronRight size={14} />
      </Link>
    </div>
  </div>
)

export default ListCard
