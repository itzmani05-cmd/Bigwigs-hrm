import { timeInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import type { Attendance, Shift } from '@/shared/types/api'
import { staggerDelay } from '@/shared/utils/motion'

// ---- Day timeline: a 06:00 to 22:00 track with the shift window outlined and the worked time filled in.
const TRACK_START = 6 * 60

const TRACK_SPAN = 16 * 60

const trackPct = (minutes: number) => Math.min(100, Math.max(0, ((minutes - TRACK_START) / TRACK_SPAN) * 100))

const minutesOfDay = (iso: string) => {
  const [hours, minutes] = timeInCompanyZone(iso).split(':').map(Number)
  return hours * 60 + minutes
}

/** Shift times arrive as"09:00:00" or as a time-of-day stored on 1970-01-01 ("1970-01-01T09:00:00.000Z"). */
const clockMinutes = (time: string) => {
  const match = /(\d{2}):(\d{2})/.exec(time)
  return match ? Number(match[1]) * 60 + Number(match[2]) : 0
}

export const DayBar = ({
  record,
  shift,
  live,
  index,
}: {
  record: Attendance
  shift: Shift | undefined
  live: boolean
  index: number
}) => {
  const start = record.checkInAt ? minutesOfDay(record.checkInAt) : null
  const running = live && Boolean(record.checkInAt) && !record.checkOutAt
  const end = record.checkOutAt
    ? minutesOfDay(record.checkOutAt)
    : running
      ? minutesOfDay(new Date().toISOString())
      : start
  return (
    <div className="relative h-2.5 rounded-full bg-page" aria-hidden="true">
      {shift && (
        <span
          className="absolute inset-y-0 rounded-full border border-border-base"
          style={{
            left: `${trackPct(clockMinutes(shift.startTime))}%`,
            width: `${trackPct(clockMinutes(shift.endTime)) - trackPct(clockMinutes(shift.startTime))}%`,
          }}
        />
      )}
      {start !== null && end !== null && (
        <>
          {/* Blocks grow left to right, a row at a time (0.03s apart, none past ten rows). */}
          <GrowBar
            className="absolute inset-y-0 rounded-full"
            delay={staggerDelay(index, 10, 0.03)}
            style={{
              left: `${trackPct(start)}%`,
              width: `${Math.max(trackPct(end) - trackPct(start), 1.5)}%`,
              backgroundColor: record.status === 'LATE' ? 'var(--warning-dot)' : 'var(--chart-2)',
            }}
          />
          {/* Still checked in today: a soft "now" marker at the end of the block. */}
          {running && (
            <span
              className="live-pulse absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
              style={{ left: `${trackPct(end)}%` }}
            />
          )}
        </>
      )}
    </div>
  )
}
