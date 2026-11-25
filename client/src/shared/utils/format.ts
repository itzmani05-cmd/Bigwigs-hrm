import { format } from 'date-fns'

// One date style for the whole app ("27 Sep 2026"). date-fns is used rather
// than toLocale*String so the output doesn't change with the viewer's browser
// locale (which gave 9/27/2026, Sep 27, 2026 and 30 Sept 2026 side by side).

type DateInput = string | number | Date | null | undefined

const toDate = (value: DateInput) => {
  if (value === null || value === undefined || value === '') return null
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

/** 27 Sep 2026 */
export const formatDate = (value: DateInput, fallback = '—') => {
  const date = toDate(value)
  return date ? format(date, 'd MMM yyyy') : fallback
}

/** 27 Sep 2026, 01:00 PM */
export const formatDateTime = (value: DateInput, fallback = '—') => {
  const date = toDate(value)
  return date ? format(date, 'd MMM yyyy, hh:mm a') : fallback
}

/** 09:02 AM */
export const formatTime = (value: DateInput, fallback = '—') => {
  const date = toDate(value)
  return date ? format(date, 'hh:mm a') : fallback
}

const EMPLOYMENT_TYPE_LABEL: Record<string, string> = {
  FULL_TIME: 'Full-time',
  PART_TIME: 'Part-time',
  CONTRACT: 'Contract',
  INTERN: 'Intern',
}

/** FULL_TIME -> "Full-time" (any other enum -> "Sentence case"). */
export const formatEnum = (value: string | null | undefined, fallback = '—') => {
  if (!value) return fallback
  if (EMPLOYMENT_TYPE_LABEL[value]) return EMPLOYMENT_TYPE_LABEL[value]
  const words = value.toLowerCase().split('_').join(' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}
