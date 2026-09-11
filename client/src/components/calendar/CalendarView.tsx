import {
  addMonths,
  addYears,
  eachDayOfInterval,
  eachMonthOfInterval,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subMonths,
  subYears,
} from 'date-fns'
import { useMemo, useState } from 'react'
import type { CompanyEvent, Holiday } from '../../types/api'

const HOLIDAY_BG: Record<string, string> = {
  PUBLIC: 'bg-error',
  RESTRICTED: 'bg-tertiary',
  COMPANY: 'bg-secondary',
  NATIONAL: 'bg-success',
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAY_INITIALS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

interface DayInfo {
  holidays: Holiday[]
  events: CompanyEvent[]
}

type DayMap = Map<string, DayInfo>

interface CalendarViewProps {
  holidays: Holiday[]
  events: CompanyEvent[]
}

const buildDayMap = (holidays: Holiday[], events: CompanyEvent[]): DayMap => {
  const map: DayMap = new Map()
  const ensure = (key: string) => {
    let entry = map.get(key)
    if (!entry) {
      entry = { holidays: [], events: [] }
      map.set(key, entry)
    }
    return entry
  }
  holidays.forEach((holiday) => ensure(holiday.holidayDate.slice(0, 10)).holidays.push(holiday))
  events.forEach((event) => ensure(event.startAt.slice(0, 10)).events.push(event))
  return map
}

const LegendDot = ({ className, label }: { className: string; label: string }) => (
  <span className="flex items-center gap-1.5">
    <span className={`h-2 w-2 rounded-full ${className}`} />
    {label}
  </span>
)

const MonthGrid = ({ anchor, dayMap }: { anchor: Date; dayMap: DayMap }) => {
  const gridStart = startOfWeek(startOfMonth(anchor))
  const gridEnd = endOfWeek(endOfMonth(anchor))
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 text-center text-label-caps uppercase text-outline">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="py-1">
            {label}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd')
          const info = dayMap.get(key)
          const inMonth = isSameMonth(day, anchor)
          const todayFlag = isToday(day)

          return (
            <div
              key={key}
              className={`flex min-h-[92px] flex-col gap-1 rounded-lg border p-1.5 text-left ${
                inMonth ? 'border-border-base bg-bg-subtle' : 'border-transparent opacity-40'
              } ${todayFlag ? 'ring-2 ring-primary' : ''}`}
            >
              <span className={`text-xs font-semibold ${todayFlag ? 'text-primary' : 'text-on-surface'}`}>
                {format(day, 'd')}
              </span>
              <div className="flex flex-col gap-0.5">
                {info?.holidays.map((holiday) => (
                  <span
                    key={holiday.id}
                    title={holiday.name}
                    className={`truncate rounded px-1 py-0.5 text-[10px] font-semibold text-white ${
                      HOLIDAY_BG[holiday.holidayType] ?? 'bg-outline'
                    }`}
                  >
                    {holiday.name}
                  </span>
                ))}
                {info?.events.map((event) => (
                  <span
                    key={event.id}
                    title={event.title}
                    className="truncate rounded bg-primary/10 px-1 py-0.5 text-[10px] font-semibold text-primary"
                  >
                    {event.title}
                  </span>
                ))}
              </div>
            </div>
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
    <div className="rounded-lg border border-border-base p-3">
      <button
        type="button"
        onClick={onSelect}
        className="mb-2 text-body-semibold text-on-surface hover:text-primary"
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
          const titleText = [...(info?.holidays.map((h) => h.name) ?? []), ...(info?.events.map((e) => e.title) ?? [])].join(
            ', ',
          )

          return (
            <div key={key} title={titleText || undefined} className="relative flex h-6 w-6 items-center justify-center">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                  !inMonth
                    ? 'text-outline/40'
                    : primaryHoliday
                      ? `${HOLIDAY_BG[primaryHoliday.holidayType] ?? 'bg-outline'} font-semibold text-white`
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
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {months.map((month) => (
        <MiniMonth key={month.toISOString()} month={month} dayMap={dayMap} onSelect={() => onSelectMonth(month)} />
      ))}
    </div>
  )
}

const CalendarView = ({ holidays, events }: CalendarViewProps) => {
  const [mode, setMode] = useState<'month' | 'year'>('month')
  const [anchor, setAnchor] = useState(() => new Date())

  const dayMap = useMemo(() => buildDayMap(holidays, events), [holidays, events])

  const goPrev = () => setAnchor((prev) => (mode === 'month' ? subMonths(prev, 1) : subYears(prev, 1)))
  const goNext = () => setAnchor((prev) => (mode === 'month' ? addMonths(prev, 1) : addYears(prev, 1)))
  const goToday = () => setAnchor(new Date())
  const openMonth = (month: Date) => {
    setAnchor(month)
    setMode('month')
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-surface-container-lowest p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous"
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <h3 className="min-w-[9rem] text-center text-section-heading text-on-surface">
            {mode === 'month' ? format(anchor, 'MMMM yyyy') : format(anchor, 'yyyy')}
          </h3>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next"
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
          <button
            type="button"
            onClick={goToday}
            className="ml-1 rounded-lg border border-border-base px-2.5 py-1 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-high"
          >
            Today
          </button>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-bg-subtle p-1">
          {(['month', 'year'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={`rounded-md px-3 py-1 text-xs font-semibold capitalize transition-colors ${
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

      {mode === 'month' ? (
        <MonthGrid anchor={anchor} dayMap={dayMap} />
      ) : (
        <YearGrid anchor={anchor} dayMap={dayMap} onSelectMonth={openMonth} />
      )}

      <div className="flex flex-wrap items-center gap-4 border-t border-border-base pt-3 text-xs text-on-surface-variant">
        <LegendDot className="bg-success" label="National holiday" />
        <LegendDot className="bg-error" label="Public holiday" />
        <LegendDot className="bg-tertiary" label="Restricted holiday" />
        <LegendDot className="bg-secondary" label="Company holiday" />
        <LegendDot className="bg-primary" label="Event" />
      </div>
    </div>
  )
}

export default CalendarView
