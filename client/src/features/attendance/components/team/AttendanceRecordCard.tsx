import { employeeName } from '@/features/attendance/utils/teamAttendance'
import Avatar from '@/shared/components/ui/Avatar'
import Badge from '@/shared/components/ui/Badge'
import type { Attendance } from '@/shared/types/api'
import { formatMinutes } from '@/shared/utils/duration'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDate, formatTime } from '@/shared/utils/format'

interface AttendanceRecordCardProps {
  record: Attendance
  index: number
  canCorrect: boolean
  onEdit: (record: Attendance) => void
}

/** Phones: one card per record instead of a clipped table. */
export const AttendanceRecordCard = ({
  record,
  index,
  canCorrect,
  onEdit: setManualTarget,
}: AttendanceRecordCardProps) => (
  <li key={record.id} className="flex items-start gap-3 px-4 py-3">
    <Avatar
      name={record.employee ? employeeName(record.employee) : '?'}
      src={employeePhotoSrc(record.employee?.id, record.employee?.profilePhotoUrl)}
      seed={index}
      size="sm"
    />
    <div className="min-w-0 flex-1">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate font-semibold text-on-surface">
          {record.employee ? employeeName(record.employee) : '—'}
        </p>
        <Badge status={record.status} dot={false} />
      </div>
      <p className="text-xs tabular-nums text-on-surface-variant">
        {formatDate(record.attendanceDate)} · In {formatTime(record.checkInAt)} · Out {formatTime(record.checkOutAt)}
      </p>
      <p className="text-xs tabular-nums text-on-surface-variant">
        Worked {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
        {record.lateMinutes > 0 ? ` · Late by ${formatMinutes(record.lateMinutes)}` : ''}
      </p>
      {canCorrect && (
        <button
          type="button"
          onClick={() => setManualTarget(record)}
          className="mt-1 text-xs font-semibold text-primary"
        >
          {record.checkInAt && !record.checkOutAt ? 'Check out' : 'Edit'}
        </button>
      )}
    </div>
  </li>
)
