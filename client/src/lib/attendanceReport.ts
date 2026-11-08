import { api } from './api'

export type ReportPeriod = 'daily' | 'weekly' | 'monthly'

export interface AttendanceReportRow {
  employeeId: string
  employeeCode: string
  name: string
  department: string | null
  present: number
  late: number
  earlyCheckout: number
  absent: number
  workMinutes: number
  breakMinutes: number
  lateMinutes: number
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
  }
  rows: AttendanceReportRow[]
}

export const fetchAttendanceReport = async (params: {
  period: ReportPeriod
  date: string
  departmentId?: string
}) => (await api.get<AttendanceReport>('/attendance/report', { params })).data

const csvCell = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`

/** Downloads the report rows as a CSV file. */
export const downloadReportCsv = (report: AttendanceReport) => {
  const header = ['Code', 'Employee', 'Department', 'Present', 'Late', 'Early checkout', 'Absent', 'Hours worked', 'Late minutes']
  const lines = report.rows.map((row) =>
    [
      row.employeeCode,
      row.name,
      row.department ?? '',
      row.present,
      row.late,
      row.earlyCheckout,
      row.absent,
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
