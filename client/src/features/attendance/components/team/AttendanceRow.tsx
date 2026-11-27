import { DayBar } from './DayBar'
import { STATUS_VIEW, employeeName } from '@/features/attendance/utils/teamAttendance'
import Badge from '@/shared/components/ui/Badge'
import PersonCell from '@/shared/components/ui/PersonCell'
import { tdClass, trClass } from '@/shared/components/ui/tableStyles'
import type { Attendance, Shift } from '@/shared/types/api'
import { formatMinutes } from '@/shared/utils/duration'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDate, formatTime } from '@/shared/utils/format'
import { Pencil } from 'lucide-react'

interface AttendanceRowProps {
  record: Attendance
  index: number
  /** Week and month views show the date of each record. */
  showDate: boolean
  canCorrect: boolean
  departmentName: string | undefined
  shift: Shift | undefined
  isToday: boolean
  onEdit: (record: Attendance) => void
}

export const AttendanceRow = ({
  record,
  index,
  showDate,
  canCorrect,
  departmentName,
  shift,
  isToday,
  onEdit: setManualTarget,
}: AttendanceRowProps) => {
  const pill = STATUS_VIEW[record.status]
  const needsCheckout = Boolean(record.checkInAt && !record.checkOutAt)
  const noCheckIn = !record.checkInAt
  return (
    <tr className={`${trClass} ${record.status === 'ABSENT' ? 'bg-danger/5' : ''}`}>
      <td className={tdClass}>
        {record.employee ? (
          <PersonCell
            name={employeeName(record.employee)}
            src={employeePhotoSrc(record.employee.id, record.employee.profilePhotoUrl)}
            seed={index}
            secondary={[record.employee.employeeCode, departmentName].filter(Boolean).join(' · ')}
          />
        ) : (
          '—'
        )}
      </td>
      <td className={tdClass}>
        {pill ? (
          <>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${pill.className}`}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: pill.dot }} aria-hidden="true" />
              {pill.label}
            </span>
            {record.status === 'LATE' && record.lateMinutes > 0 && (
              <p className="mt-0.5 text-xs text-on-surface-variant">Late by {formatMinutes(record.lateMinutes)}</p>
            )}
            {record.status === 'ABSENT' && <p className="mt-0.5 text-xs text-on-surface-variant">Marked absent</p>}
          </>
        ) : (
          <Badge status={record.status} dot={false} />
        )}
      </td>
      {showDate && (
        <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>
          {formatDate(record.attendanceDate)}
        </td>
      )}
      <td
        className={`${tdClass} whitespace-nowrap tabular-nums ${record.status === 'LATE' ? 'font-semibold text-warning-text' : record.checkInAt ? 'text-on-surface' : 'text-on-surface-variant'}`}
      >
        {record.checkInAt ? formatTime(record.checkInAt) : '—'}
      </td>
      <td
        className={`${tdClass} whitespace-nowrap tabular-nums ${record.checkOutAt ? 'text-on-surface' : 'text-on-surface-variant'}`}
      >
        {record.checkOutAt ? formatTime(record.checkOutAt) : '—'}
      </td>
      <td className={tdClass}>
        <DayBar record={record} shift={shift} live={isToday} index={index} />
      </td>
      <td
        className={`${tdClass} whitespace-nowrap text-right tabular-nums ${record.checkInAt ? 'font-semibold text-on-surface' : 'text-on-surface-variant'}`}
      >
        {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
      </td>
      {canCorrect && (
        <td className={`${tdClass} text-right`}>
          {noCheckIn || needsCheckout ? (
            <button
              type="button"
              onClick={() => setManualTarget(record)}
              title={needsCheckout ? 'Record the check-out time' : 'Mark check-in'}
              className={`h-9 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition ${
                needsCheckout
                  ? 'bg-accent text-on-accent hover:bg-accent-hover'
                  : 'bg-accent-tint text-accent-on-tint hover:bg-accent-border'
              }`}
            >
              {needsCheckout ? 'Check out' : 'Mark attendance'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setManualTarget(record)}
              title="Edit attendance"
              aria-label="Edit attendance"
              className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border-base text-on-surface-variant transition hover:bg-page hover:text-on-surface"
            >
              <Pencil size={14} />
            </button>
          )}
        </td>
      )}
    </tr>
  )
}
