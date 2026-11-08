import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { formatMinutes, minutesSince } from '../../lib/duration'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  TODAY_ATTENDANCE_QUERY_KEY,
  fetchTodayAttendance,
  fetchWorkSessions,
  workSessionsQueryKey,
} from '../../lib/attendanceQueries'
import { useAuth } from '../../context/AuthContext'
import { useNowTick } from '../../hooks/useNowTick'
import type { Attendance } from '../../types/api'
import { Card } from '../ui/Card'
import { ErrorState } from '../ui/States'
import { CardSkeleton } from '../ui/Skeleton'
import { formatTime } from '../../lib/format'
import { Briefcase, CirclePlay, CircleStop, LogIn, LogOut, type LucideIcon, Timer } from 'lucide-react'

// The action you can take right now is the solid button; the other is outlined.
const PRIMARY_BUTTON = 'bg-primary text-on-primary hover:enabled:opacity-90'
const SECONDARY_BUTTON =
  'border border-border-base bg-surface-container-lowest text-on-surface-variant hover:enabled:bg-surface-container-low'

const FULL_DAY_MINUTES = 8 * 60
const RING_RADIUS = 52
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

const STATUS_META: Record<string, { label: string; dot: string; pill: string }> = {
  PRESENT: { label: 'Present', dot: 'bg-success', pill: 'bg-success/10 text-success-text' },
  LATE: { label: 'Late', dot: 'bg-warning', pill: 'bg-warning/10 text-warning-text' },
  EARLY_CHECKOUT: { label: 'Early checkout', dot: 'bg-warning', pill: 'bg-warning/10 text-warning-text' },
  ABSENT: { label: 'Absent', dot: 'bg-danger', pill: 'bg-danger/10 text-danger-text' },
}

const InfoRow = ({
  icon: Icon,
  iconClass,
  label,
  value,
}: {
  icon: LucideIcon
  iconClass: string
  label: string
  value: string
}) => (
  <div className="flex items-center gap-3 rounded-control bg-bg-subtle px-3 py-1.5">
    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${iconClass}`}>
      <Icon size={16} strokeWidth={1.75} />
    </span>
    <div className="min-w-0">
      <p className="text-caption text-on-surface-variant">{label}</p>
      <p className="text-body-semibold truncate text-on-surface">{value}</p>
    </div>
  </div>
)

const TodayAttendanceCard = () => {
  const queryClient = useQueryClient()
  const { profile } = useAuth()
  const employeeId = profile?.employeeId
  useNowTick()

  const { data: today, isLoading, error } = useQuery({
    queryKey: [...TODAY_ATTENDANCE_QUERY_KEY, employeeId],
    queryFn: () => fetchTodayAttendance(employeeId!),
    enabled: Boolean(employeeId),
  })

  const { data: sessions } = useQuery({
    queryKey: today ? workSessionsQueryKey(today.id) : ['work-sessions', 'none'],
    queryFn: () => fetchWorkSessions(today!.id),
    enabled: Boolean(today),
  })

  const activeSession = sessions?.find((session) => !session.endedAt) ?? null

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

  if (isLoading) {
    return (
      <CardSkeleton lines={5} label="Loading today's attendance" />
    )
  }
  if (error) {
    return <ErrorState message={getApiErrorMessage(error, 'Could not load attendance.')} />
  }

  const totalWorkMinutes =
    (today?.totalWorkMinutes ?? 0) + (activeSession ? minutesSince(activeSession.startedAt) : 0)
  const progress = Math.min(1, totalWorkMinutes / FULL_DAY_MINUTES)
  const statusMeta = today?.status ? (STATUS_META[today.status] ?? STATUS_META.PRESENT) : null

  const ringLabel = today?.checkOutAt ? 'Checked out' : today?.checkInAt ? 'Checked in' : 'Not checked in'
  const ringTime = today?.checkOutAt
    ? formatTime(today.checkOutAt)
    : today?.checkInAt
      ? formatTime(today.checkInAt)
      : '--:--'

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-on-surface">Today's Attendance</h3>
          <p className="mt-0.5 text-caption text-on-surface-variant">
            {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        {statusMeta && (
          <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-caption font-semibold ${statusMeta.pill}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dot}`} />
            {statusMeta.label}
          </span>
        )}
      </div>

      <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-center">
        <div className="relative flex h-40 w-40 shrink-0 items-center justify-center self-center">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={RING_RADIUS} strokeWidth="10" className="fill-none stroke-surface-container-high" />
            <circle
              cx="60"
              cy="60"
              r={RING_RADIUS}
              strokeWidth="10"
              strokeLinecap="round"
              className="fill-none stroke-success transition-all duration-500 ease-out"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-success/10 text-success-text">
              <Briefcase size={18} strokeWidth={1.75} />
            </span>
            <span className="text-base font-bold text-on-surface">{ringTime}</span>
            <span className="text-caption font-semibold text-success-text">{ringLabel}</span>
          </div>
        </div>

        <div className="flex w-full flex-col justify-center gap-1.5 sm:w-56 sm:flex-none">
          <InfoRow
            icon={LogIn}
            iconClass="bg-info/10 text-info-text"
            label="Check In"
            value={today?.checkInAt ? formatTime(today.checkInAt) : '--:--'}
          />
          <InfoRow
            icon={LogOut}
            iconClass="bg-danger/10 text-danger-text"
            label="Check Out"
            value={today?.checkOutAt ? formatTime(today.checkOutAt) : '--:--'}
          />
          <InfoRow
            icon={Timer}
            iconClass="bg-secondary/10 text-secondary"
            label="Total Working Time"
            value={formatMinutes(totalWorkMinutes)}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => checkInMutation.mutate()}
          disabled={Boolean(today?.checkInAt) || checkInMutation.isPending}
          className={`flex flex-1 items-center justify-center gap-2 rounded-control px-4 py-2 text-body-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            today?.checkInAt ? SECONDARY_BUTTON : PRIMARY_BUTTON
          }`}
        >
          <CirclePlay size={18} strokeWidth={1.75} />
          Check In
        </button>
        <button
          type="button"
          onClick={() => checkOutMutation.mutate()}
          disabled={!today?.checkInAt || Boolean(today?.checkOutAt) || checkOutMutation.isPending}
          className={`flex flex-1 items-center justify-center gap-2 rounded-control px-4 py-2 text-body-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            today?.checkInAt && !today?.checkOutAt ? PRIMARY_BUTTON : SECONDARY_BUTTON
          }`}
        >
          <CircleStop size={18} strokeWidth={1.75} />
          Check Out
        </button>
      </div>
    </Card>
  )
}

export default TodayAttendanceCard
