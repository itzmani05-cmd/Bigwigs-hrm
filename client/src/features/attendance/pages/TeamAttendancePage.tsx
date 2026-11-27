import { useState } from 'react'
import ManualAttendanceModal from '@/features/attendance/components/ManualAttendanceModal'
import RequirePermission from '@/features/layout/components/RequirePermission'
import StatStrip from '@/shared/components/ui/StatStrip'
import { useAuth } from '@/shared/context/AuthContext'
import { toast } from 'sonner'
import { toastApiError } from '@/shared/api/client'
import { downloadReportCsv, fetchAttendanceReport } from '@/features/attendance/api/attendanceReport'
import type { Attendance } from '@/shared/types/api'
import PageHeader from '@/shared/components/ui/PageHeader'
import { AttendanceTable } from '@/features/attendance/components/team/AttendanceTable'
import { NotCheckedInList } from '@/features/attendance/components/team/NotCheckedInList'
import { TeamAttendanceToolbar } from '@/features/attendance/components/team/TeamAttendanceToolbar'
import { TeamPeriodControls } from '@/features/attendance/components/team/TeamPeriodControls'
import { TeamSummaryTable } from '@/features/attendance/components/team/TeamSummaryTable'
import { useTeamAttendanceFilters } from '@/features/attendance/hooks/useTeamAttendanceFilters'
import { useTeamAttendanceLookups } from '@/features/attendance/hooks/useTeamAttendanceLookups'
import { useTeamDayOverview } from '@/features/attendance/hooks/useTeamDayOverview'
import { useTeamPeriodSummary } from '@/features/attendance/hooks/useTeamPeriodSummary'
import { useTeamRecords } from '@/features/attendance/hooks/useTeamRecords'
import { NOT_CHECKED_IN_STEP } from '@/features/attendance/utils/teamAttendance'
import { teamDayStats } from '@/features/attendance/utils/teamDayStats'
import { periodHeading, periodOf } from '@/features/attendance/utils/teamPeriod'

const TeamAttendancePageContent = () => {
  const filters = useTeamAttendanceFilters()
  const { view, anchor, employeeId, departmentId, shiftId } = filters
  const period = periodOf(view, anchor)
  const { dayKey, isToday } = period
  // null = closed, 'new' = mark a missing day, Attendance = correct / check out that record
  const [manualTarget, setManualTarget] = useState<Attendance | 'new' | null>(null)
  // Employee picked from the "not checked in" list, pre-filled into the Mark form.
  const [markEmployeeId, setMarkEmployeeId] = useState<string | undefined>(undefined)
  const { hasPermission } = useAuth()
  const canCorrect = hasPermission('attendance:correct')

  const { departments, shifts, employees } = useTeamAttendanceLookups()
  const records = useTeamRecords(filters, period)
  const summary = useTeamPeriodSummary(filters, period)
  const overview = useTeamDayOverview(filters, period, employees)
  const { notCheckedIn, notCheckedInShown, setNotCheckedInShown } = overview

  const downloadReport = async () => {
    try {
      const report = await fetchAttendanceReport({
        period: view === 'day' ? 'daily' : view === 'week' ? 'weekly' : 'monthly',
        date: dayKey,
        departmentId: departmentId || undefined,
        shiftId: shiftId || undefined,
      })
      if (report.rows.length === 0) {
        toast.info('No attendance to export for this period.')
        return
      }
      downloadReportCsv(report)
    } catch (err) {
      toastApiError(err, 'Could not download the report.')
    }
  }

  const controls = <TeamPeriodControls filters={filters} period={period} onExport={downloadReport} />
  const toolbar = (
    <TeamAttendanceToolbar
      filters={filters}
      counts={overview.counts}
      departments={departments}
      shifts={shifts}
      chipEmployee={employees?.find((item) => item.id === employeeId)}
    />
  )
  const { subtitle, eyebrow } = periodHeading(view, anchor, period)

  return (
    <div className="space-y-5">
      <PageHeader
        display
        eyebrow={eyebrow}
        title="Team attendance"
        subtitle={subtitle}
        actions={<div className="hidden xl:block">{controls}</div>}
      />

      <div className="xl:hidden">{controls}</div>

      {view === 'day' && <StatStrip items={teamDayStats(overview, employees, isToday)} columns={5} />}

      {summary.weekSummaryMode ? (
        <TeamSummaryTable filters={filters} summary={summary} employees={employees} toolbar={toolbar} />
      ) : (
        <AttendanceTable
          filters={filters}
          records={records}
          departments={departments}
          shifts={shifts}
          isToday={isToday}
          canCorrect={canCorrect}
          toolbar={toolbar}
          onEdit={setManualTarget}
        />
      )}

      {notCheckedIn.length > 0 && (
        <NotCheckedInList
          employees={notCheckedIn}
          shown={notCheckedInShown}
          onShowMore={() => setNotCheckedInShown((shown) => shown + NOT_CHECKED_IN_STEP)}
          isToday={isToday}
          canCorrect={canCorrect}
          onMark={(id) => {
            setMarkEmployeeId(id)
            setManualTarget('new')
          }}
        />
      )}

      {manualTarget && (
        <ManualAttendanceModal
          record={manualTarget === 'new' ? undefined : manualTarget}
          defaultDate={view === 'day' ? dayKey : undefined}
          defaultEmployeeId={manualTarget === 'new' ? markEmployeeId : undefined}
          employees={employees}
          onClose={() => {
            setManualTarget(null)
            setMarkEmployeeId(undefined)
          }}
        />
      )}
    </div>
  )
}

const TeamAttendancePage = () => (
  <RequirePermission permission="attendance:read-all">
    <TeamAttendancePageContent />
  </RequirePermission>
)

export default TeamAttendancePage
