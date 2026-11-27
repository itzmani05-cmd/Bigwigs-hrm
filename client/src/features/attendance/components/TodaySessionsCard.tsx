import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { Pencil, Plus } from 'lucide-react'
import { Fragment, useState } from 'react'
import { toast } from 'sonner'
import { formatHm, minutesSince } from '@/shared/utils/duration'
import { api, toastApiError } from '@/shared/api/client'
import {
  TODAY_ATTENDANCE_QUERY_KEY,
  fetchTodayAttendance,
  fetchWorkSessions,
  workSessionsQueryKey,
} from '@/features/attendance/api/attendanceQueries'
import { useAuth } from '@/shared/context/AuthContext'
import { useNowTick } from '@/shared/hooks/useNowTick'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import type { WorkSession } from '@/shared/types/api'

/**"09:30" in the browser's time zone, for a <input type="time">. */
const toTimeInput = (iso: string) => format(new Date(iso), 'HH:mm')

/** The session's own day at the given"HH:mm", as an ISO timestamp. */
const atTime = (dayIso: string, hhmm: string) => {
  const [hours, minutes] = hhmm.split(':').map(Number)
  const date = new Date(dayIso)
  date.setHours(hours, minutes, 0, 0)
  return date.toISOString()
}

const clock = (iso: string) => format(new Date(iso), 'HH:mm')

const timeField =
  'mt-1 block h-10 rounded-[12px] border border-border-base bg-header px-3 text-sm text-on-surface focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active'

const TodaySessionsCard = () => {
  const queryClient = useQueryClient()
  const { profile, hasPermission } = useAuth()
  const canEditSessions = hasPermission('work-sessions:manage')
  const employeeId = profile?.employeeId
  useNowTick()

  const { data: today } = useQuery({
    queryKey: [...TODAY_ATTENDANCE_QUERY_KEY, employeeId],
    queryFn: () => fetchTodayAttendance(employeeId!),
    enabled: Boolean(employeeId),
  })

  const { data: sessions, isLoading } = useQuery({
    queryKey: today ? workSessionsQueryKey(today.id) : ['work-sessions', 'none'],
    queryFn: () => fetchWorkSessions(today!.id),
    enabled: Boolean(today),
  })

  const list = [...(sessions ?? [])].sort((a, b) => a.startedAt.localeCompare(b.startedAt))
  const activeSession = list.find((session) => !session.endedAt) ?? null
  const [editing, setEditing] = useState<{ id: string; start: string; end: string } | null>(null)

  const invalidate = () => {
    if (today) queryClient.invalidateQueries({ queryKey: workSessionsQueryKey(today.id) })
    queryClient.invalidateQueries({ queryKey: TODAY_ATTENDANCE_QUERY_KEY })
  }

  const startMutation = useMutation({
    mutationFn: () => api.post(`/attendance/${today!.id}/sessions`),
    onSuccess: () => {
      invalidate()
      toast.success('Work session started')
    },
    onError: (error) => toastApiError(error, 'Could not start work session.'),
  })

  const endMutation = useMutation({
    mutationFn: (sessionId: string) => api.post(`/work-sessions/${sessionId}/end`),
    onSuccess: () => {
      invalidate()
      toast.success('Work session ended')
    },
    onError: (error) => toastApiError(error, 'Could not end work session.'),
  })

  const updateMutation = useMutation({
    mutationFn: ({ session, start, end }: { session: WorkSession; start: string; end: string }) =>
      api.patch(`/work-sessions/${session.id}`, {
        startedAt: atTime(session.startedAt, start),
        // An active session only has a start time to correct.
        endedAt: session.endedAt && end ? atTime(session.startedAt, end) : undefined,
      }),
    onSuccess: () => {
      invalidate()
      setEditing(null)
      toast.success('Work session updated')
    },
    onError: (error) => toastApiError(error, 'Could not update work session.'),
  })

  const canStart = Boolean(today?.checkInAt) && !today?.checkOutAt && !activeSession
  const disabledReason = !today?.checkInAt
    ? 'Check in to start a work session.'
    : today?.checkOutAt
      ? 'You have already checked out for today.'
      : activeSession
        ? 'End your active session before starting a new one.'
        : null

  const workedTotal = list.reduce(
    (sum, session) => sum + (session.endedAt ? (session.durationMinutes ?? 0) : minutesSince(session.startedAt)),
    0,
  )
  const gapAfter = (index: number) => {
    const current = list[index]
    const next = list[index + 1]
    return current?.endedAt && next
      ? Math.max(0, Math.round((new Date(next.startedAt).getTime() - new Date(current.endedAt).getTime()) / 60_000))
      : 0
  }
  const breakTotal = list.reduce((sum, _session, index) => sum + gapAfter(index), 0)

  return (
    <section className="flex h-full flex-col overflow-hidden rounded-[20px] border border-border-soft bg-surface-container-lowest">
      <header className="flex items-center justify-between gap-3 p-5 pb-3">
        <h2 className="text-lg font-semibold text-on-surface">Work sessions</h2>
        <button
          type="button"
          onClick={() => startMutation.mutate()}
          disabled={!canStart || startMutation.isPending}
          title={disabledReason ?? undefined}
          className="flex h-9 items-center gap-1.5 rounded-full bg-sidebar-active px-3.5 text-[13px] font-semibold text-sidebar-accent transition-colors hover:bg-sidebar-active/70 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={15} strokeWidth={2} />
          Add session
        </button>
      </header>

      {isLoading ? (
        <div className="px-5 pb-5">
          <ListSkeleton rows={3} variant="boxed" trailing label="Loading sessions" />
        </div>
      ) : list.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-1 px-5 pb-8 text-center">
          <h3 className="text-sm font-semibold text-on-surface">No work sessions yet</h3>
          <p className="max-w-[220px] text-[13px] text-ink-muted">
            Check in, then add a work session to track the time spent on your work.
          </p>
        </div>
      ) : (
        <ol className="flex-1 px-5 pb-4">
          {list.map((session, index) => {
            const isActive = !session.endedAt
            const gap = gapAfter(index)
            return (
              <Fragment key={session.id}>
                <li>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-xs font-semibold ${
                        isActive ? 'bg-success/10 text-success-text' : 'bg-sidebar-active text-sidebar-accent'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold tabular-nums text-on-surface">
                        {clock(session.startedAt)} &rarr;{' '}
                        {session.endedAt ? (
                          clock(session.endedAt)
                        ) : (
                          <span className="text-success-text">Active now</span>
                        )}
                      </p>
                      <p className="text-[13px] text-ink-muted">
                        {formatHm(session.endedAt ? (session.durationMinutes ?? 0) : minutesSince(session.startedAt))}{' '}
                        worked
                      </p>
                    </div>
                    {isActive && (
                      <button
                        type="button"
                        onClick={() => endMutation.mutate(session.id)}
                        disabled={endMutation.isPending}
                        className="h-8 rounded-full border border-danger/30 px-3 text-xs font-semibold text-danger-text transition-colors hover:bg-danger/5 disabled:opacity-60"
                      >
                        End session
                      </button>
                    )}
                    {canEditSessions && editing?.id !== session.id && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            id: session.id,
                            start: toTimeInput(session.startedAt),
                            end: session.endedAt ? toTimeInput(session.endedAt) : '',
                          })
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-page hover:text-on-surface"
                        aria-label="Edit session times"
                        title="Edit times"
                      >
                        <Pencil size={15} strokeWidth={1.8} />
                      </button>
                    )}
                  </div>
                  {editing?.id === session.id && (
                    <form
                      className="mt-3 flex flex-wrap items-end gap-3 rounded-[14px] bg-page p-3"
                      onSubmit={(event) => {
                        event.preventDefault()
                        updateMutation.mutate({ session, start: editing.start, end: editing.end })
                      }}
                    >
                      <label className="text-xs font-semibold text-ink-muted">
                        Start
                        <input
                          type="time"
                          required
                          value={editing.start}
                          onChange={(event) => setEditing({ ...editing, start: event.target.value })}
                          className={timeField}
                        />
                      </label>
                      {session.endedAt && (
                        <label className="text-xs font-semibold text-ink-muted">
                          End
                          <input
                            type="time"
                            required
                            value={editing.end}
                            onChange={(event) => setEditing({ ...editing, end: event.target.value })}
                            className={timeField}
                          />
                        </label>
                      )}
                      <button
                        type="submit"
                        disabled={updateMutation.isPending}
                        className="h-10 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent hover:bg-accent-hover disabled:opacity-50"
                      >
                        {updateMutation.isPending ? 'Saving…' : 'Save'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className="h-10 rounded-full px-4 text-sm font-semibold text-on-surface-variant hover:bg-surface-container"
                      >
                        Cancel
                      </button>
                    </form>
                  )}
                </li>
                {gap > 0 && (
                  <li aria-label="Break" className="flex items-center gap-3 py-2.5">
                    <span className="flex w-7 justify-center" aria-hidden="true">
                      <span className="h-5 border-l border-dashed border-outline-variant" />
                    </span>
                    <span className="text-[13px] text-ink-muted">Break · {formatHm(gap)}</span>
                  </li>
                )}
                {gap === 0 && index < list.length - 1 && <li className="h-3" aria-hidden="true" />}
              </Fragment>
            )
          })}
        </ol>
      )}

      {list.length > 0 && (
        <footer className="flex items-center justify-between gap-3 border-t border-border-soft bg-page/60 px-5 py-3 text-[13px]">
          <span className="text-ink-muted">Total</span>
          <span className="font-semibold tabular-nums text-on-surface">
            {formatHm(workedTotal)} worked · {formatHm(breakTotal)} breaks
          </span>
        </footer>
      )}
    </section>
  )
}

export default TodaySessionsCard
