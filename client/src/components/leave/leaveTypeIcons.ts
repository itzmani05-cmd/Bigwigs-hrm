import { CalendarX, House, PlaneTakeoff, Stethoscope, type LucideIcon } from 'lucide-react'

export const LEAVE_TYPE_ICONS: Record<string, LucideIcon> = {
  ANNUAL: PlaneTakeoff,
  SICK: Stethoscope,
  PERSONAL: House,
  UNPAID: CalendarX,
}

export const leaveInputClass =
  'w-full rounded-control border border-border-base bg-bg-subtle px-3 py-2 text-body text-on-surface focus:border-primary focus:outline-none focus:ring-0'
