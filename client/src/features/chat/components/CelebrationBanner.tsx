import { useQuery } from '@tanstack/react-query'
import { X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { fetchBirthdays, fetchCalendarDay } from '@/features/calendar/api/calendar'
import { celebrationsForDay } from '@/features/chat/utils/celebrations'

const dismissedKey = (todayKey: string) => `chat:celebrations-dismissed:${todayKey}`

const readDismissed = (todayKey: string) => {
  try {
    return localStorage.getItem(dismissedKey(todayKey)) === '1'
  } catch {
    return false
  }
}

/** "Happy Birthday, Anisha!" / "Happy Diwali to all!" pinned above the company chat, driven by the calendar. */
const CelebrationBanner = () => {
  const { hasPermission } = useAuth()
  const enabled = hasPermission('calendar:read')
  const todayKey = todayKeyInCompanyZone()
  const [dismissed, setDismissed] = useState(() => readDismissed(todayKey))

  const day = useQuery({
    queryKey: ['calendar', 'day', todayKey],
    queryFn: () => fetchCalendarDay(todayKey),
    enabled,
    staleTime: 60 * 60 * 1000,
  })
  const birthdays = useQuery({
    queryKey: ['calendar', 'birthdays'],
    queryFn: fetchBirthdays,
    enabled,
    staleTime: 60 * 60 * 1000,
  })

  const celebrations = useMemo(
    () => celebrationsForDay(todayKey, day.data?.holidays ?? [], birthdays.data ?? []),
    [todayKey, day.data, birthdays.data],
  )

  if (!enabled || dismissed || celebrations.length === 0) return null

  const dismiss = () => {
    setDismissed(true)
    try {
      localStorage.setItem(dismissedKey(todayKey), '1')
    } catch {
      // Storage unavailable: the banner just returns on the next visit.
    }
  }

  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-surface border border-border-base bg-primary/5 px-4 py-3"
    >
      <ul className="min-w-0 flex-1 space-y-1">
        {celebrations.map((celebration) => (
          <li key={celebration.key} className="flex items-center gap-2 text-sm font-semibold text-on-surface">
            <span className="text-xl leading-none" aria-hidden="true">
              {celebration.emoji}
            </span>
            <span className="min-w-0">{celebration.text}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss celebrations"
        className="shrink-0 rounded-control p-1 text-on-surface-variant transition hover:bg-surface-container"
      >
        <X size={16} />
      </button>
    </div>
  )
}

export default CelebrationBanner
