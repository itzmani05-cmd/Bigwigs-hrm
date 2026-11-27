import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, LogIn, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { formatHm, minutesSince } from '@/shared/utils/duration'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  TODAY_ATTENDANCE_QUERY_KEY,
  fetchTodayAttendance,
  fetchWorkSessions,
  workSessionsQueryKey,
} from '@/features/attendance/api/attendanceQueries'
import { useAuth } from '@/shared/context/AuthContext'
import { useNowTick } from '@/shared/hooks/useNowTick'
import type { Attendance } from '@/shared/types/api'
import { ErrorState } from '@/shared/components/ui/States'
import { CardSkeleton } from '@/shared/components/ui/Skeleton'
import { format } from 'date-fns'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const TARGET_MINUTES = 8 * 60

const hhmm = (iso: string | null | undefined) => (iso ? format(new Date(iso), 'HH:mm') : '—')
const hourOf = (iso: string) => {
  const date = new Date(iso)
  return date.getHours() + date.getMinutes() / 60
}

/** The status pill: what kind of day today is so far. */
const statusPill = (today: Attendance | null | undefined) => {
  if (!today?.checkInAt) return null
  if (today.status === 'LATE')
    return { text: `Late · +${today.lateMinutes} min`, className: 'bg-warning/10 text-warning-text', dot: 'bg-warning' }
  if (today.status === 'EARLY_CHECKOUT')
    return { text: 'Early checkout', className: 'bg-warning/10 text-warning-text', dot: 'bg-warning' }
  if (today.status === 'ABSENT') return { text: 'Absent', className: 'bg-danger/10 text-danger-text', dot: 'bg-danger' }
  return { text: 'Present · on time', className: 'bg-success/10 text-success-text', dot: 'bg-success' }
}

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted">{label}</p>
    <p className="mt-1 text-[22px] font-medium leading-none tracking-[-0.02em] tabular-nums text-on-surface">{value}</p>
  </div>
)

const TodayAttendanceCard = () => {
  const queryClient = useQueryClient()
  const { profile } = useAuth()
  const employeeId = profile?.employeeId
  useNowTick()

  const {
    data: today,
    isLoading,
    error,
  } = useQuery({
    queryKey: [...TODAY_ATTENDANCE_QUERY_KEY, employeeId],
    queryFn: () => fetchTodayAttendance(employeeId!),
    enabled: Boolean(employeeId),
  })

  const { data: sessions } = useQuery({
    queryKey: today ? workSessionsQueryKey(today.id) : ['work-sessions', 'none'],
    queryFn: () => fetchWorkSessions(today!.id),
    enabled: Boolean(today),
  })

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: TODAY_ATTENDANCE_QUERY_KEY })
    if (today) queryClient.invalidateQueries({ queryKey: workSessionsQueryKey(today.id) })
  }

  const checkInMutation = useMutation({
    mutationFn: () => api.post<Attendance>('/attendance/check-in'),
    onSuccess: () => {
      invalidateAll()
      toast.success('Checked in')
    },
    onError: (err) => toastApiError(err, 'Could not check in.'),
  })
  const checkOutMutation = useMutation({
    mutationFn: () => api.post<Attendance>('/attendance/check-out'),
    onSuccess: () => {
      invalidateAll()
      toast.success('Checked out')
    },
    onError: (err) => toastApiError(err, 'Could not check out.'),
  })

  if (isLoading) return <CardSkeleton lines={5} label="Loading today's attendance" />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load attendance.')} />

  const list = [...(sessions ?? [])].sort((a, b) => a.startedAt.localeCompare(b.startedAt))
  const active = list.find((session) => !session.endedAt) ?? null
  const worked = (today?.totalWorkMinutes ?? 0) + (active ? minutesSince(active.startedAt) : 0)
  // Breaks are the gaps between one session ending and the next starting.
  const gapBreaks = list.reduce((sum, session, index) => {
    const previous = list[index - 1]
    return previous?.endedAt
      ? sum + Math.max(0, (new Date(session.startedAt).getTime() - new Date(previous.endedAt).getTime()) / 60_000)
      : sum
  }, 0)
  const breaks = today?.totalBreakMinutes || gapBreaks
  const pill = statusPill(today)

  // The day axis: 08:00–18:00 at least, widened to fit anything outside it.
  const nowHour = new Date().getHours() + new Date().getMinutes() / 60
  const firstHour = list.length ? Math.min(8, Math.floor(hourOf(list[0].startedAt))) : 8
  const lastHour = Math.max(
    18,
    ...list.map((session) => Math.ceil(session.endedAt ? hourOf(session.endedAt) : nowHour)),
  )
  const span = lastHour - firstHour
  const ticks = Array.from({ length: Math.floor(span / 2) + 1 }, (_, index) => firstHour + index * 2)
  const place = (hour: number) => `${((hour - firstHour) / span) * 100}%`

  const targetMet = worked >= TARGET_MINUTES
  const subtitle = !today?.checkInAt
    ? "You haven't checked in yet"
    : `${today.checkOutAt ? 'Checked out' : 'Checked in'} at ${hhmm(today.checkOutAt ?? today.checkInAt)} · ${list.length} ${list.length === 1 ? 'session' : 'sessions'}`

  return (
    <section className="flex h-full flex-col rounded-[20px] border border-border-soft bg-surface-container-lowest p-5 sm:p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold leading-tight text-on-surface">Today</h2>
          <p className="mt-0.5 text-[13px] text-ink-muted">{subtitle}</p>
        </div>
        {pill && (
          <span
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${pill.className}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${pill.dot}`} aria-hidden="true" />
            {pill.text}
          </span>
        )}
      </header>

      <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted">Worked</p>
          <p className="mt-1 text-[44px] font-medium leading-none tracking-[-0.03em] tabular-nums text-on-surface">
            {formatHm(worked)}
          </p>
        </div>
        <Stat label="Check in" value={hhmm(today?.checkInAt)} />
        <Stat label="Check out" value={hhmm(today?.checkOutAt)} />
        <Stat label="Breaks" value={formatHm(breaks)} />
      </div>

      <div className="mt-5">
        <div
          className="relative h-8 rounded-[10px] bg-page"
          role="img"
          aria-label="Today's work sessions on a timeline"
        >
          {list.map((session) => {
            const start = hourOf(session.startedAt)
            const end = session.endedAt ? hourOf(session.endedAt) : nowHour
            return (
              <span
                key={session.id}
                className="absolute top-1.5 h-5 rounded-full bg-accent"
                style={{ left: place(start), width: `max(6px, calc(${place(end)} - ${place(start)}))` }}
              />
            )
          })}
        </div>
        <div className="relative mt-1.5 h-4 text-[11px] tabular-nums text-ink-muted" aria-hidden="true">
          {ticks.map((hour) => (
            <span key={hour} className="absolute -translate-x-1/2" style={{ left: place(hour) }}>
              {String(hour).padStart(2, '0')}:00
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <div className="h-1 flex-1 rounded-full bg-surface-container" aria-hidden="true">
          <GrowBar
            className="h-full rounded-full bg-success transition-all duration-500"
            style={{ width: `${Math.min(100, (worked / TARGET_MINUTES) * 100)}%` }}
          />
        </div>
        <span
          className={`whitespace-nowrap text-xs font-semibold tabular-nums ${targetMet ? 'text-success-text' : 'text-ink-muted'}`}
        >
          {targetMet
            ? `${TARGET_MINUTES / 60}h target met · +${formatHm(worked - TARGET_MINUTES)}`
            : `${formatHm(TARGET_MINUTES - worked)} to the ${TARGET_MINUTES / 60}h target`}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-page px-4 py-3.5">
        {today?.checkOutAt ? (
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full bg-success/10 text-success-text"
              aria-hidden="true"
            >
              <Check size={18} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-sm font-semibold text-on-surface">You&rsquo;re done for today</p>
              <p className="text-[13px] text-ink-muted">See you tomorrow.</p>
            </div>
          </div>
        ) : today?.checkInAt ? (
          <>
            <div>
              <p className="text-sm font-semibold text-on-surface">You&rsquo;re checked in</p>
              <p className="text-[13px] text-ink-muted">Finishing for the day? Check out when you&rsquo;re done.</p>
            </div>
            <button
              type="button"
              onClick={() => checkOutMutation.mutate()}
              disabled={checkOutMutation.isPending}
              className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container-low disabled:opacity-50"
            >
              <LogOut size={16} strokeWidth={1.8} />
              Check out
            </button>
          </>
        ) : (
          <>
            <div>
              <p className="text-sm font-semibold text-on-surface">Ready to start?</p>
              <p className="text-[13px] text-ink-muted">Check in to begin your day.</p>
            </div>
            <button
              type="button"
              onClick={() => checkInMutation.mutate()}
              disabled={checkInMutation.isPending}
              className="flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-50"
            >
              <LogIn size={16} strokeWidth={1.8} />
              Check in
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default TodayAttendanceCard
