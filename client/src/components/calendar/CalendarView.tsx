import {
  addMonths,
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
} from 'date-fns'
import { useEffect, useMemo, useRef, useState } from 'react'
import { HOLIDAY_TYPE_FILL } from '../../lib/holidayType'
import type { Birthday, CompanyEvent, Holiday } from '../../types/api'

const HOLIDAY_BG = HOLIDAY_TYPE_FILL
const BIRTHDAY_FILL = 'bg-pink-500 text-white'

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAY_INITIALS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

interface DayInfo {
  holidays: Holiday[]
  events: CompanyEvent[]
}

type DayMap = Map<string, DayInfo>
/** Keyed by "MM-dd" because birthdays recur every year. */
type BirthdayMap = Map<string, Birthday[]>

interface CalendarViewProps {
  holidays: Holiday[]
  events: CompanyEvent[]
  birthdays: Birthday[]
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

const birthdayKey = (month: number, day: number) =>
  `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`

const buildBirthdayMap = (birthdays: Birthday[]): BirthdayMap => {
  const map: BirthdayMap = new Map()
  birthdays.forEach((birthday) => {
    const key = birthdayKey(birthday.month, birthday.day)
    map.set(key, [...(map.get(key) ?? []), birthday])
  })
  return map
}

const LegendDot = ({ className, label }: { className: string; label: string }) => (
  <span className="flex items-center gap-1.5">
    <span className={`h-2 w-2 rounded-full ${className}`} />
    {label}
  </span>
)

const MonthGrid = ({ anchor, dayMap, birthdayMap }: { anchor: Date; dayMap: DayMap; birthdayMap: BirthdayMap }) => {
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
          const dayBirthdays = birthdayMap.get(format(day, 'MM-dd'))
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
                    className={`truncate rounded px-1 py-0.5 text-[10px] font-semibold ${
                      HOLIDAY_BG[holiday.holidayType] ?? 'bg-outline text-on-primary'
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
                {inMonth &&
                  dayBirthdays?.map((birthday) => (
                    <span
                      key={birthday.employeeId}
                      title={`${birthday.name}'s birthday`}
                      className="truncate rounded bg-pink-500/10 px-1 py-0.5 text-[10px] font-semibold text-pink-600"
                    >
                      🎂 {birthday.name}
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

/** Compact month that only highlights days with an event, holiday or birthday. */
const MiniMonth = ({
  month,
  dayMap,
  birthdayMap,
  selected,
  onSelect,
}: {
  month: Date
  dayMap: DayMap
  birthdayMap: BirthdayMap
  selected: boolean
  onSelect: () => void
}) => {
  const gridStart = startOfWeek(startOfMonth(month))
  const gridEnd = endOfWeek(endOfMonth(month))
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })

  return (
    <div
      className={`rounded-lg border p-3 transition-colors ${
        selected ? 'border-primary bg-primary/5' : 'border-border-base'
      }`}
    >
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
          const inMonth = isSameMonth(day, month)
          const info = inMonth ? dayMap.get(key) : undefined
          const dayBirthdays = inMonth ? birthdayMap.get(format(day, 'MM-dd')) : undefined
          const primaryHoliday = info?.holidays[0]
          const hasEvent = !!info?.events.length
          const hasBirthday = !!dayBirthdays?.length
          const titleText = [
            ...(info?.holidays.map((h) => h.name) ?? []),
            ...(info?.events.map((e) => e.title) ?? []),
            ...(dayBirthdays?.map((b) => `${b.name}'s birthday`) ?? []),
          ].join(', ')

          const fill = primaryHoliday
            ? HOLIDAY_BG[primaryHoliday.holidayType] ?? 'bg-outline text-on-primary'
            : hasEvent
              ? 'bg-primary/15 text-primary'
              : hasBirthday
                ? BIRTHDAY_FILL
                : ''

          return (
            <div key={key} title={titleText || undefined} className="relative flex h-6 items-center justify-center">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                  !inMonth ? 'text-outline/40' : fill ? `${fill} font-semibold` : 'text-on-surface-variant'
                }`}
              >
                {format(day, 'd')}
              </span>
              {hasBirthday && fill !== BIRTHDAY_FILL && (
                <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-pink-500" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const CalendarView = ({ holidays, events, birthdays }: CalendarViewProps) => {
  const [anchor, setAnchor] = useState(() => new Date())
  const yearListRef = useRef<HTMLDivElement>(null)
  const monthRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  const dayMap = useMemo(() => buildDayMap(holidays, events), [holidays, events])
  const birthdayMap = useMemo(() => buildBirthdayMap(birthdays), [birthdays])
  const year = anchor.getFullYear()
  const months = useMemo(() => {
    const start = startOfYear(new Date(year, 0, 1))
    return eachMonthOfInterval({ start, end: endOfYear(start) })
  }, [year])

  // Scroll the year list (not the page) so the selected month is at the top.
  useEffect(() => {
    const list = yearListRef.current
    const target = monthRefs.current.get(anchor.getMonth())
    if (list && target) list.scrollTo({ top: target.offsetTop - list.offsetTop, behavior: 'smooth' })
  }, [anchor])

  const goPrev = () => setAnchor((prev) => subMonths(prev, 1))
  const goNext = () => setAnchor((prev) => addMonths(prev, 1))
  const goToday = () => setAnchor(new Date())

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-surface-container-lowest p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous month"
              className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-high"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <h3 className="min-w-[9rem] text-center text-section-heading text-on-surface">
              {format(anchor, 'MMMM yyyy')}
            </h3>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next month"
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
          <MonthGrid anchor={anchor} dayMap={dayMap} birthdayMap={birthdayMap} />
        </div>

        <div className="relative flex min-h-[420px] flex-col lg:border-l lg:border-border-base lg:pl-5">
          <h3 className="mb-3 text-section-heading text-on-surface">{format(anchor, 'yyyy')}</h3>
          <div className="relative flex-1">
            <div
              ref={yearListRef}
              className="flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1 lg:absolute lg:inset-0 lg:max-h-none"
            >
              {months.map((month) => (
                <div
                  key={month.toISOString()}
                  ref={(node) => {
                    if (node) monthRefs.current.set(month.getMonth(), node)
                    else monthRefs.current.delete(month.getMonth())
                  }}
                >
                  <MiniMonth
                    month={month}
                    dayMap={dayMap}
                    birthdayMap={birthdayMap}
                    selected={isSameMonth(month, anchor)}
                    onSelect={() => setAnchor(month)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-border-base pt-3 text-xs text-on-surface-variant">
        <LegendDot className="bg-primary" label="National holiday" />
        <LegendDot className="bg-tertiary" label="Public holiday" />
        <LegendDot className="bg-on-surface-variant" label="Restricted holiday" />
        <LegendDot className="bg-secondary" label="Company holiday" />
        <LegendDot className="border-2 border-primary bg-primary/10" label="Event" />
        <LegendDot className="bg-pink-500" label="Birthday" />
      </div>
    </div>
  )
}

export default CalendarView
