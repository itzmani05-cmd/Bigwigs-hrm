import type { CalendarItem } from '../../lib/calendarApi'
import { HOLIDAY_TYPE_FILL } from '../../lib/holidayType'

const HOLIDAY_DOT: Record<string, string> = {
  NATIONAL: 'bg-primary',
  PUBLIC: 'bg-tertiary',
  RESTRICTED: 'bg-on-surface-variant',
  COMPANY: 'bg-secondary',
}

export const LEAVE_CHIP = 'bg-info/10 text-info-text'
export const BIRTHDAY_FILL = 'bg-secondary text-white'

export const itemChipClass = (item: CalendarItem): { chip: string; dot: string } => {
  switch (item.kind) {
    case 'holiday':
      return {
        chip: HOLIDAY_TYPE_FILL[item.holiday.holidayType] ?? 'bg-outline text-on-primary',
        dot: HOLIDAY_DOT[item.holiday.holidayType] ?? 'bg-outline',
      }
    case 'event':
      return { chip: 'bg-primary/10 text-primary', dot: 'border-2 border-primary bg-primary/10' }
    case 'leave':
      return { chip: LEAVE_CHIP, dot: 'bg-info' }
    case 'birthday':
      return { chip: 'bg-secondary/10 text-secondary', dot: 'bg-secondary' }
  }
}
