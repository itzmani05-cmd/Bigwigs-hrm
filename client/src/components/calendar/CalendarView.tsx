import {
  addMonths,
  addYears,
  eachDayOfInterval,
  eachMonthOfInterval,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  isWeekend,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subMonths,
  subYears,
} from 'date-fns'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo } from 'react'
import type { CompanyEvent, Holiday } from '../../types/api'

const HOLIDAY_DOT: Record<string, string> = {
  PUBLIC: 'bg-danger',
  RESTRICTED: 'bg-tertiary',
  COMPANY: 'bg-secondary',
  NATIONAL: 'bg-success',
}

const HOLIDAY_CHIP: Record<string, string> = {
  PUBLIC: 'bg-danger/10 text-danger',
  RESTRICTED: 'bg-tertiary/10 text-tertiary',
  COMPANY: 'bg-secondary/10 text-secondary',
  NATIONAL: 'bg-success/10 text-success',
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAY_INITIALS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MAX_VISIBLE_CHIPS = 2

export interface DayInfo {
  date: Date
  holidays: Holiday[]
  events: CompanyEvent[]
}

type DayMap = Map<string, DayInfo>

export type CalendarMode = 'month' | 'year'

interface CalendarViewProps {
  holidays: Holiday[]
  events: CompanyEvent[]
  onSelectDay?: (day: DayInfo) => void
  selectedDate?: Date | null
  anchor: Date
  mode: CalendarMode
  onAnchorChange: (date: Date) => void
  onModeChange: (mode: CalendarMode) => void
}

const buildDayMap = (holidays: Holiday[], events: CompanyEvent[]): DayMap => {
  const map: DayMap = new Map()
  const ensure = (key: string, date: Date) => {
    let entry = map.get(key)
    if (!entry) {
      entry = { date, holidays: [], events: [] }
      map.set(key, entry)
    }
    return entry
  }
  holidays.forEach((holiday) => {
    const date = new Date(holiday.holidayDate)
    ensure(holiday.holidayDate.slice(0, 10), date).holidays.push(holiday)
  })
  events.forEach((event) => {
    const date = new Date(event.startAt)
    ensure(event.startAt.slice(0, 10), date).events.push(event)
  })
  return map
}

const LegendDot = ({ className, label }: { className: string; label: string }) => (
  <span className="flex items-center gap-1.5">
    <span className={`h-2 w-2 rounded-full ${className}`} />
    {label}
  </span>
)

const MonthGrid = ({
  anchor,
  dayMap,
  onSelectDay,
  selectedDate,
}: {
  anchor: Date
  dayMap: DayMap
  onSelectDay?: (day: DayInfo) => void
  selectedDate?: Date | null
}) => {
  const gridStart = startOfWeek(startOfMonth(anchor))
  const gridEnd = endOfWeek(endOfMonth(anchor))
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })

  return (
    <div>
      <div className="grid grid-cols-7 text-center text-label-caps uppercase text-outline">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="py-2">
            {label}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd')
          const info = dayMap.get(key)
          const inMonth = isSameMonth(day, anchor)
          const todayFlag = isToday(day)
          const selected = !!selectedDate && isSameDay(day, selectedDate)
          const items = [...(info?.holidays ?? []), ...(info?.events ?? [])]
          const visible = items.slice(0, MAX_VISIBLE_CHIPS)
          const overflow = items.length - visible.length

          return (
            <button
              type="button"
              key={key}
              onClick={() => info && onSelectDay?.(info)}
              disabled={!info}
              className={`flex min-h-[104px] flex-col items-stretch gap-1 rounded-xl border p-2 text-left transition sm:min-h-[122px] sm:p-2.5 ${
                inMonth ? 'bg-surface-container-lowest' : 'bg-transparent opacity-40'
              } ${
                selected
                  ? 'border-primary ring-2 ring-primary/30'
                  : todayFlag
                    ? 'border-primary/50'
                    : 'border-border-base'
              } ${isWeekend(day) && inMonth ? 'bg-bg-subtle' : ''} ${
                info ? 'cursor-pointer hover:border-primary/40 hover:shadow-sm' : 'cursor-default'
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                  todayFlag ? 'bg-primary text-on-primary' : 'text-on-surface'
                }`}
              >
                {format(day, 'd')}
              </span>
              <div className="flex flex-col gap-1">
                {visible.map((item) => {
                  const isHoliday = 'holidayDate' in item
                  const label = isHoliday ? item.name : item.title
                  const chipClass = isHoliday
                    ? (HOLIDAY_CHIP[item.holidayType] ?? 'bg-outline/10 text-outline')
                    : 'bg-primary/10 text-primary'
                  return (
                    <span key={item.id} title={label} className={`truncate rounded px-1.5 py-0.5 text-[10px] font-semibold ${chipClass}`}>
                      {label}
                    </span>
                  )
                })}
                {overflow > 0 && (
                  <span className="px-1.5 text-[10px] font-semibold text-on-surface-variant">+{overflow} more</span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const MiniMonth = ({ month, dayMap, onSelect }: { month: Date; dayMap: DayMap; onSelect: () => void }) => {
  const gridStart = startOfWeek(startOfMonth(month))
  const gridEnd = endOfWeek(endOfMonth(month))
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })

  return (
    <div className="rounded-xl border border-border-base bg-surface-container-lowest p-3.5">
      <button
        type="button"
        onClick={onSelect}
        className="mb-2 text-body-semibold text-on-surface transition hover:text-primary"
      >
        {format(month, 'MMMM')}
      </button>
      <div className="grid grid-cols-7 gap-0.5 text-center text-[9px] uppercase text-outline">
        {WEEKDAY_INITIALS.map((label, index) => (
          <div key={`${label}-${index}`}>{label}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd')
          const info = dayMap.get(key)
          const inMonth = isSameMonth(day, month)
          const primaryHoliday = info?.holidays[0]
          const hasEvent = !!info?.events.length

          return (
            <div key={key} className="relative flex h-6 w-6 items-center justify-center">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                  !inMonth
                    ? 'text-outline/40'
                    : primaryHoliday
                      ? `${HOLIDAY_DOT[primaryHoliday.holidayType] ?? 'bg-outline'} font-semibold text-white`
                      : isToday(day)
                        ? 'bg-primary/15 font-semibold text-primary'
                        : 'text-on-surface'
                }`}
              >
                {format(day, 'd')}
              </span>
              {hasEvent && <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-primary" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const YearGrid = ({
  anchor,
  dayMap,
  onSelectMonth,
}: {
  anchor: Date
  dayMap: DayMap
  onSelectMonth: (date: Date) => void
}) => {
  const months = eachMonthOfInterval({ start: startOfYear(anchor), end: endOfYear(anchor) })

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {months.map((month) => (
        <MiniMonth key={month.toISOString()} month={month} dayMap={dayMap} onSelect={() => onSelectMonth(month)} />
      ))}
    </div>
  )
}

const CalendarView = ({
  holidays,
  events,
  onSelectDay,
  selectedDate,
  anchor,
  mode,
  onAnchorChange,
  onModeChange,
}: CalendarViewProps) => {
  const dayMap = useMemo(() => buildDayMap(holidays, events), [holidays, events])

  const goPrev = () => onAnchorChange(mode === 'month' ? subMonths(anchor, 1) : subYears(anchor, 1))
  const goNext = () => onAnchorChange(mode === 'month' ? addMonths(anchor, 1) : addYears(anchor, 1))
  const goToday = () => onAnchorChange(new Date())
  const openMonth = (month: Date) => {
    onAnchorChange(month)
    onModeChange('month')
  }

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-surface-container-lowest p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="hidden h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary sm:flex">
            <CalendarDays size={18} />
          </span>
          <h2 className="min-w-[10rem] text-page-title text-on-surface sm:min-w-[13rem]">
            {mode === 'month' ? format(anchor, 'MMMM yyyy') : format(anchor, 'yyyy')}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-border-base p-0.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous"
              className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={goToday}
              className="rounded-md px-2.5 py-1 text-xs font-semibold text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              Today
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next"
              className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-bg-subtle p-1">
            {(['month', 'year'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onModeChange(option)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  mode === option
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      {mode === 'month' ? (
        <MonthGrid anchor={anchor} dayMap={dayMap} onSelectDay={onSelectDay} selectedDate={selectedDate} />
      ) : (
        <YearGrid anchor={anchor} dayMap={dayMap} onSelectMonth={openMonth} />
      )}

      <div className="flex flex-wrap items-center gap-4 border-t border-border-base pt-4 text-xs text-on-surface-variant">
        <LegendDot className="bg-success" label="National holiday" />
        <LegendDot className="bg-danger" label="Public holiday" />
        <LegendDot className="bg-tertiary" label="Restricted holiday" />
        <LegendDot className="bg-secondary" label="Company holiday" />
        <LegendDot className="bg-primary" label="Event" />
      </div>
    </div>
  )
}

export default CalendarView
