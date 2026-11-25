import type { Shift } from '@/shared/types/api'

/** Shift times come back as "1970-01-01T09:30:00.000Z" (a time-of-day column); take "09:30". */
export const timeOf = (value: string) => value.slice(11, 16)

export const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export const shiftLengthMinutes = (shift: Shift) => {
  const start = minutesOf(timeOf(shift.startTime))
  let end = minutesOf(timeOf(shift.endTime))
  if (end <= start) end += 24 * 60 // overnight
  return end - start
}

/** "Night Shift (22:00 – 06:00)" for dropdowns and lists. */
export const shiftLabel = (shift: Pick<Shift, 'name' | 'startTime' | 'endTime'>) =>
  `${shift.name} (${timeOf(shift.startTime)} – ${timeOf(shift.endTime)})`
