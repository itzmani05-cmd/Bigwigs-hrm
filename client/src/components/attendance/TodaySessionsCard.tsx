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

const formatTime = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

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
    <Card className="flex flex-col gap-4">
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
        <Spinner label="Loading sessions..." />
      ) : (
        <div className="flex flex-col">
          {sessions?.map((session, index) => {
            const isActive = !session.endedAt
            const isLast = index === sessions.length - 1
            return (
              <div key={session.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${isActive ? 'bg-success' : 'bg-outline-variant'}`} />
                  {!isLast && <span className="w-px flex-1 bg-border-base" />}
                </div>
                <div className="flex flex-1 items-center justify-between gap-2 pb-4">
                  <span className="text-body text-on-surface">
                    {formatTime(session.startedAt)} &rarr;{' '}
                    {session.endedAt ? formatTime(session.endedAt) : <span className="font-semibold text-success">Active</span>}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-caption text-on-surface-variant">
                      {formatMinutes(session.endedAt ? (session.durationMinutes ?? 0) : minutesSince(session.startedAt))}
                    </span>
                    {isActive && (
                      <button
                        type="button"
                        onClick={() => endMutation.mutate(session.id)}
                        disabled={endMutation.isPending}
                        className="text-caption font-semibold text-danger hover:underline disabled:opacity-60"
                      >
                        End
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )
}

export default TodaySessionsCard
