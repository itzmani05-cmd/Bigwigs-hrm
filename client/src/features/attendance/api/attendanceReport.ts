import { api } from '@/shared/api/client'

export type ReportPeriod = 'daily' | 'weekly' | 'monthly'

export interface AttendanceReportRow {
  employeeId: string
  employeeCode: string
  name: string
  department: string | null
  shift: string | null
  present: number
  late: number
  earlyCheckout: number
  absent: number
  workMinutes: number
  breakMinutes: number
  lateMinutes: number
  /** Approved "permission" leave days in the period. */
  permissionLeave: number
  /** Approved half-day permission, in days (0.5 each). */
  halfDayPermission: number
  /** Approved unpaid (loss of pay) leave days in the period. */
  lopLeave: number
}

export interface AttendanceReport {
  period: ReportPeriod
  fromDate: string
  toDate: string
  employees: number
  totals: {
    present: number
    late: number
    earlyCheckout: number
    absent: number
    workMinutes: number
    lateMinutes: number
    permissionLeave: number
    halfDayPermission: number
    lopLeave: number
  }
  rows: AttendanceReportRow[]
}

export const fetchAttendanceReport = async (params: {
  period: ReportPeriod
  date: string
  departmentId?: string
  shiftId?: string
  employeeId?: string
}) => (await api.get<AttendanceReport>('/attendance/report', { params })).data

const csvCell = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`

/** Downloads the report rows as a CSV file. */
export const downloadReportCsv = (report: AttendanceReport) => {
  const header = [
    'Code',
    'Employee',
    'Department',
    'Shift',
    'Present',
    'Late',
    'Early checkout',
    'Absent',
    'Permission leave',
    'Half day permission',
    'LOP leave',
    'Hours worked',
    'Late minutes',
  ]
  const lines = report.rows.map((row) =>
    [
      row.employeeCode,
      row.name,
      row.department ?? '',
      row.shift ?? '',
      row.present,
      row.late,
      row.earlyCheckout,
      row.absent,
      row.permissionLeave,
      row.halfDayPermission,
      row.lopLeave,
      (row.workMinutes / 60).toFixed(2),
      row.lateMinutes,
    ]
      .map(csvCell)
      .join(','),
  )
  const csv = [header.map(csvCell).join(','), ...lines].join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `attendance-${report.period}-${report.fromDate}_${report.toDate}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
