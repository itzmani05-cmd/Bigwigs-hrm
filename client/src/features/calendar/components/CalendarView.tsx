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
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import type { CalendarItem } from '@/features/calendar/api/calendar'
import type { Birthday } from '@/shared/types/api'
import { itemsForDay, itemTitle, type DayMap } from '@/features/calendar/utils/calendarItems'
import { BIRTHDAY_FILL, itemChipClass } from '@/features/calendar/utils/itemStyles'

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAY_INITIALS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MAX_CHIPS = 3

type BirthdayMap = Map<string, Birthday[]>

interface CalendarViewProps {
  anchor: Date
  onAnchorChange: (date: Date) => void
  dayMap: DayMap
  birthdayMap: BirthdayMap
  loading?: boolean
  onSelectItem: (item: CalendarItem) => void
  onSelectDay: (date: Date, items: CalendarItem[]) => void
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
  birthdayMap,
  onSelectItem,
  onSelectDay,
}: Pick<CalendarViewProps, 'anchor' | 'dayMap' | 'birthdayMap' | 'onSelectItem' | 'onSelectDay'>) => {
  const days = eachDayOfInterval({ start: startOfWeek(startOfMonth(anchor)), end: endOfWeek(endOfMonth(anchor)) })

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
          const inMonth = isSameMonth(day, anchor)
          const items = inMonth ? itemsForDay(day, dayMap, birthdayMap) : []
          const hidden = items.length - MAX_CHIPS
          const todayFlag = isToday(day)

          return (
            <div
              key={day.toISOString()}
              className={`flex min-h-[92px] min-w-0 flex-col gap-1 rounded-control border p-1.5 text-left ${
                inMonth ? 'border-border-base bg-bg-subtle' : 'border-transparent opacity-40'
              } ${todayFlag ? 'ring-2 ring-primary' : ''}`}
            >
              <button
                type="button"
                onClick={() => items.length > 0 && onSelectDay(day, items)}
                className={`w-fit rounded-control text-xs font-semibold ${todayFlag ? 'text-primary' : 'text-on-surface'} ${
                  items.length > 0 ? 'hover:text-primary' : 'cursor-default'
                }`}
              >
                {format(day, 'd')}
              </button>
              <div className="flex min-w-0 flex-col gap-0.5">
                {items.slice(0, hidden > 0 ? MAX_CHIPS - 1 : MAX_CHIPS).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    title={itemTitle(item)}
                    onClick={() => onSelectItem(item)}
                    className={`truncate rounded-control px-1 py-0.5 text-left text-[11px] font-semibold transition hover:opacity-80 ${itemChipClass(item).chip}`}
                  >
                    {item.kind === 'birthday'
                      ? `${item.birthday.name}'s birthday`
                      : item.kind === 'leave'
                        ? `${item.leave.employeeName}`
                        : itemTitle(item)}
                  </button>
                ))}
                {hidden > 0 && (
                  <button
                    type="button"
                    onClick={() => onSelectDay(day, items)}
                    className="rounded-control px-1 py-0.5 text-left text-[11px] font-semibold text-on-surface-variant hover:bg-surface-container-high"
                  >
                    +{hidden + 1} more
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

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
  const days = eachDayOfInterval({ start: startOfWeek(startOfMonth(month)), end: endOfWeek(endOfMonth(month)) })

  return (
    <div
      className={`rounded-control border p-3 transition-colors ${selected ? 'border-primary bg-primary/5' : 'border-border-base'}`}
    >
      <button type="button" onClick={onSelect} className="mb-2 text-body-semibold text-on-surface hover:text-primary">
        {format(month, 'MMMM')}
      </button>
      <div className="grid grid-cols-7 gap-0.5 text-center text-[11px] uppercase text-outline">
        {WEEKDAY_INITIALS.map((label, index) => (
          <div key={`${label}-${index}`}>{label}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day) => {
          const inMonth = isSameMonth(day, month)
          const items = inMonth ? itemsForDay(day, dayMap, birthdayMap) : []
          const first = items.find((item) => item.kind !== 'leave' && item.kind !== 'birthday') ?? items[0]
          const hasBirthday = items.some((item) => item.kind === 'birthday')
          const fill =
            first?.kind === 'birthday'
              ? BIRTHDAY_FILL
              : first?.kind === 'leave'
                ? 'bg-info/15 text-info-text'
                : first
                  ? itemChipClass(first).chip
                  : ''

          return (
            <div
              key={day.toISOString()}
              title={items.map(itemTitle).join(', ') || undefined}
              className="relative flex h-6 items-center justify-center"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                  !inMonth ? 'text-outline/40' : fill ? `${fill} font-semibold` : 'text-on-surface-variant'
                }`}
              >
                {format(day, 'd')}
              </span>
              {hasBirthday && fill !== BIRTHDAY_FILL && (
                <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-secondary" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const CalendarView = ({
  anchor,
  onAnchorChange,
  dayMap,
  birthdayMap,
  loading,
  onSelectItem,
  onSelectDay,
}: CalendarViewProps) => {
  const yearListRef = useRef<HTMLDivElement>(null)
  const monthRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  const year = anchor.getFullYear()
  const months = useMemo(() => {
    const start = startOfYear(new Date(year, 0, 1))
    return eachMonthOfInterval({ start, end: endOfYear(start) })
  }, [year])

  useEffect(() => {
    const list = yearListRef.current
    const target = monthRefs.current.get(anchor.getMonth())
    if (list && target) list.scrollTo({ top: target.offsetTop - list.offsetTop, behavior: 'smooth' })
  }, [anchor])

  return (
    <div className="flex flex-col gap-4 rounded-surface bg-surface-container-lowest p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onAnchorChange(subMonths(anchor, 1))}
              aria-label="Previous month"
              className="rounded-control p-1.5 text-on-surface-variant hover:bg-surface-container-high"
            >
              <ChevronLeft size={20} />
            </button>
            <h3 className="min-w-[9rem] text-center text-section-heading text-on-surface">
              {format(anchor, 'MMMM yyyy')}
            </h3>
            <button
              type="button"
              onClick={() => onAnchorChange(addMonths(anchor, 1))}
              aria-label="Next month"
              className="rounded-control p-1.5 text-on-surface-variant hover:bg-surface-container-high"
            >
              <ChevronRight size={20} />
            </button>
            <button
              type="button"
              onClick={() => onAnchorChange(new Date())}
              className="ml-1 rounded-control border border-border-base px-2.5 py-1 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-high"
            >
              Today
            </button>
            {loading && <span className="text-xs text-on-surface-variant">Loading…</span>}
          </div>
          <MonthGrid
            anchor={anchor}
            dayMap={dayMap}
            birthdayMap={birthdayMap}
            onSelectItem={onSelectItem}
            onSelectDay={onSelectDay}
          />
        </div>

        <div className="relative flex min-h-[420px] flex-col lg:border-l lg:border-border-base lg:pl-5">
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onAnchorChange(new Date(year - 1, anchor.getMonth(), 1))}
              aria-label="Previous year"
              className="rounded-control p-1 text-on-surface-variant hover:bg-surface-container-high"
            >
              <ChevronLeft size={18} />
            </button>
            <h3 className="text-section-heading text-on-surface">{year}</h3>
            <button
              type="button"
              onClick={() => onAnchorChange(new Date(year + 1, anchor.getMonth(), 1))}
              aria-label="Next year"
              className="rounded-control p-1 text-on-surface-variant hover:bg-surface-container-high"
            >
              <ChevronRight size={18} />
            </button>
          </div>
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
                    onSelect={() => onAnchorChange(month)}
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
        <LegendDot className="bg-info" label="Leave" />
        <LegendDot className="bg-secondary" label="Birthday" />
      </div>
    </div>
  )
}

export default CalendarView
