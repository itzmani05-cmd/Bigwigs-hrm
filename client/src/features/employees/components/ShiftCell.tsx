import { minutesOf, shiftLengthMinutes, timeOf } from '@/features/companySetup/utils/shiftTime'
import type { Employee } from '@/shared/types/api'

/** The shift as a name, its hours and a bar showing where in the 24-hour day it sits. */
export const ShiftCell = ({ shift }: { shift: Employee['shift'] }) => {
  if (!shift) return <span className="text-on-surface-variant">—</span>
  const start = minutesOf(timeOf(shift.startTime))
  const length = Math.min(shiftLengthMinutes(shift), 1440 - start)
  return (
    <div className="w-44">
      <p className="whitespace-nowrap text-[13px]">
        <span className="font-semibold text-on-surface">{shift.name}</span>{' '}
        <span className="tabular-nums text-on-surface-variant">
          {timeOf(shift.startTime)}–{timeOf(shift.endTime)}
        </span>
      </p>
      <div className="mt-1.5 h-1 w-full rounded-full bg-surface-container" aria-hidden="true">
        <div
          className="h-full rounded-full bg-sidebar-accent/60"
          style={{ marginLeft: `${(start / 1440) * 100}%`, width: `${Math.max((length / 1440) * 100, 3)}%` }}
        />
      </div>
    </div>
  )
}
