import { addDays, differenceInCalendarDays, format } from 'date-fns'
import type { CalendarItem, CalendarLeave } from '@/features/calendar/api/calendar'
import type { Birthday, CompanyEvent, Holiday } from '@/shared/types/api'

export type DayMap = Map<string, CalendarItem[]>

const MAX_SPAN_DAYS = 62

const KIND_ORDER: Record<CalendarItem['kind'], number> = { holiday: 0, event: 1, leave: 2, birthday: 3 }

const localKey = (date: Date) => format(date, 'yyyy-MM-dd')

const dateOnly = (key: string) => new Date(`${key.slice(0, 10)}T00:00:00`)

const eventLastDay = (event: CompanyEvent) => {
  const start = new Date(event.startAt)
  if (!event.endAt) return start
  const end = new Date(event.endAt)
  const isMidnight = end.getHours() === 0 && end.getMinutes() === 0 && end.getSeconds() === 0
  return isMidnight && end > start ? new Date(end.getTime() - 1) : end
}

const spanKeys = (start: Date, end: Date) => {
  const length = Math.min(Math.max(differenceInCalendarDays(end, start), 0), MAX_SPAN_DAYS)
  return Array.from({ length: length + 1 }, (_, index) => localKey(addDays(start, index)))
}

const birthdayKey = (month: number, day: number) => `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`

export const buildDayMap = (holidays: Holiday[], events: CompanyEvent[], leaves: CalendarLeave[]): DayMap => {
  const map: DayMap = new Map()
  const add = (key: string, item: CalendarItem) => map.set(key, [...(map.get(key) ?? []), item])

  for (const holiday of holidays) {
    const key = holiday.holidayDate.slice(0, 10)
    add(key, { kind: 'holiday', key: `holiday-${holiday.id}`, holiday })
  }
  for (const event of events) {
    for (const key of spanKeys(new Date(event.startAt), eventLastDay(event))) {
      add(key, { kind: 'event', key: `event-${event.id}`, event })
    }
  }
  for (const leave of leaves) {
    for (const key of spanKeys(dateOnly(leave.startDate), dateOnly(leave.endDate))) {
      add(key, { kind: 'leave', key: `leave-${leave.id}`, leave })
    }
  }
  for (const items of map.values()) items.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind])
  return map
}

export const buildBirthdayMap = (birthdays: Birthday[]) => {
  const map = new Map<string, Birthday[]>()
  for (const birthday of birthdays) {
    const key = birthdayKey(birthday.month, birthday.day)
    map.set(key, [...(map.get(key) ?? []), birthday])
  }
  return map
}

export const itemsForDay = (date: Date, dayMap: DayMap, birthdayMap: Map<string, Birthday[]>): CalendarItem[] => {
  const key = localKey(date)
  const isLeapDayFallback =
    date.getMonth() === 1 && date.getDate() === 28 && new Date(date.getFullYear(), 1, 29).getMonth() !== 1
  const birthdays = [
    ...(birthdayMap.get(format(date, 'MM-dd')) ?? []),
    ...(isLeapDayFallback ? (birthdayMap.get('02-29') ?? []) : []),
  ]
  return [
    ...(dayMap.get(key) ?? []),
    ...birthdays.map((birthday): CalendarItem => ({
      kind: 'birthday',
      key: `birthday-${birthday.employeeId}`,
      birthday,
    })),
  ]
}

export const itemTitle = (item: CalendarItem) => {
  switch (item.kind) {
    case 'holiday':
      return item.holiday.name
    case 'event':
      return item.event.title
    case 'leave':
      return `${item.leave.employeeName} · ${item.leave.leaveType}`
    case 'birthday':
      return `${item.birthday.name}'s birthday`
  }
}
