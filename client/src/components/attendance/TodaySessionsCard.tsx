import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { formatMinutes, minutesSince } from '../../lib/duration'
import { api, toastApiError } from '../../lib/api'
import {
  TODAY_ATTENDANCE_QUERY_KEY,
  fetchTodayAttendance,
  fetchWorkSessions,
  workSessionsQueryKey,
} from '../../lib/attendanceQueries'
import { useAuth } from '../../context/AuthContext'
import { useNowTick } from '../../hooks/useNowTick'
import { Card } from '../ui/Card'
import { Spinner } from '../ui/States'
import { formatTime } from '../../lib/format'

const TodaySessionsCard = () => {
  const queryClient = useQueryClient()
  const { profile } = useAuth()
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

  const activeSession = sessions?.find((session) => !session.endedAt) ?? null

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

  const canStart = Boolean(today?.checkInAt) && !today?.checkOutAt && !activeSession
  const disabledReason = !today?.checkInAt
    ? 'Check in to start a work session.'
    : today?.checkOutAt
      ? 'You have already checked out for today.'
      : activeSession
        ? 'End your active session before starting a new one.'
        : null

  return (
    <Card className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px] text-on-surface-variant">laptop_mac</span>
          <h3 className="text-base font-bold text-on-surface">Today's Work Sessions</h3>
        </div>
        <button
          type="button"
          onClick={() => startMutation.mutate()}
          disabled={!canStart || startMutation.isPending}
          title={disabledReason ?? undefined}
          className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-1.5 text-caption font-semibold text-primary transition-colors hover:enabled:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
          Add Session
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-1 items-center justify-center">
          <Spinner label="Loading sessions..." />
        </div>
      ) : !sessions || sessions.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-1.5 pb-8 text-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bg-subtle text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">laptop_mac</span>
          </span>
          <h4 className="text-body-semibold text-on-surface">No work sessions yet</h4>
          <p className="max-w-[200px] text-caption text-on-surface-variant">
            Add a work session to track the time spent on your work.
          </p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-center gap-3">
          {sessions.map((session) => {
            const isActive = !session.endedAt
            return (
              <div
                key={session.id}
                className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
                  isActive ? 'border-success/30 bg-success/5' : 'border-border-base bg-bg-subtle'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      isActive ? 'bg-success/15 text-success-text' : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">laptop_mac</span>
                  </span>
                  <div>
                    <p className="text-body-semibold text-on-surface">
                      {formatTime(session.startedAt)} &rarr;{' '}
                      {session.endedAt ? formatTime(session.endedAt) : <span className="text-success-text">Active now</span>}
                    </p>
                    <p className="text-caption text-on-surface-variant">
                      {formatMinutes(session.endedAt ? (session.durationMinutes ?? 0) : minutesSince(session.startedAt))} worked
                    </p>
                  </div>
                </div>
                {isActive && (
                  <button
                    type="button"
                    onClick={() => endMutation.mutate(session.id)}
                    disabled={endMutation.isPending}
                    className="rounded-lg border border-danger/30 px-3 py-1.5 text-caption font-semibold text-danger-text transition-colors hover:bg-danger/5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    End Session
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )
}

export default TodaySessionsCard
