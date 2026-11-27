import type { Birthday, Holiday } from '@/shared/types/api'

/** Festival-specific emoji; anything else gets a generic party popper. */
const EMOJI_BY_KEYWORD: Array<[RegExp, string]> = [
  [/diwali|deepavali/i, '🪔'],
  [/holi\b/i, '🎨'],
  [/christmas/i, '🎄'],
  [/new year/i, '🎆'],
  [/eid|ramzan|ramadan|bakrid|muharram/i, '🌙'],
  [/pongal|sankranti|lohri|onam/i, '🌾'],
  [/independence|republic|gandhi/i, '🇮🇳'],
  [/dussehra|navratri|durga|ganesh|rakhi|raksha/i, '🙏'],
]

interface Celebration {
  key: string
  emoji: string
  text: string
}

const joinNames = (names: string[]) =>
  names.length <= 1 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`

const isLeapYear = (year: number) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0

/**
 * What the calendar says is worth celebrating on `todayKey` (YYYY-MM-DD, company zone):
 * active non-optional holidays, then birthdays. Feb 29 birthdays fall on Feb 28 in non-leap years.
 */
export const celebrationsForDay = (todayKey: string, holidays: Holiday[], birthdays: Birthday[]): Celebration[] => {
  const [year, month, day] = todayKey.split('-').map(Number)
  const leapFallback = month === 2 && day === 28 && !isLeapYear(year)

  const festivals = holidays
    .filter((holiday) => holiday.isActive && !holiday.isOptional && holiday.holidayType !== 'RESTRICTED')
    .filter((holiday) => holiday.holidayDate.slice(0, 10) === todayKey)
    .map((holiday): Celebration => ({
      key: `holiday-${holiday.id}`,
      emoji: EMOJI_BY_KEYWORD.find(([pattern]) => pattern.test(holiday.name))?.[1] ?? '🎉',
      text: `Happy ${holiday.name} to all!`,
    }))

  const names = birthdays
    .filter(
      (birthday) =>
        (birthday.month === month && birthday.day === day) ||
        (leapFallback && birthday.month === 2 && birthday.day === 29),
    )
    .map((birthday) => birthday.name)

  return names.length
    ? [
        ...festivals,
        { key: `birthday-${todayKey}-${names.join()}`, emoji: '🎂', text: `Happy Birthday, ${joinNames(names)}!` },
      ]
    : festivals
}
