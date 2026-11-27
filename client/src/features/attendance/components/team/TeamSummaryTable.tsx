import type { ReactNode } from 'react'
import type { TeamAttendanceFiltersState } from '@/features/attendance/hooks/useTeamAttendanceFilters'
import type { TeamPeriodSummary } from '@/features/attendance/hooks/useTeamPeriodSummary'
import { PAGE_SIZE } from '@/features/attendance/utils/teamAttendance'
import { getApiErrorMessage } from '@/shared/api/client'
import { buttonClass } from '@/shared/components/ui/Button'
import PersonCell from '@/shared/components/ui/PersonCell'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import TableFooter from '@/shared/components/ui/TableFooter'
import {
  tableBusyClass,
  tableClass,
  tableFrameClass,
  tbodyClass,
  tdClass,
  thClass,
  theadClass,
  trClass,
} from '@/shared/components/ui/tableStyles'
import type { Employee } from '@/shared/types/api'
import { formatMinutes } from '@/shared/utils/duration'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { Eye } from 'lucide-react'

interface TeamSummaryTableProps {
  filters: TeamAttendanceFiltersState
  summary: TeamPeriodSummary
  employees: Employee[] | undefined
  toolbar: ReactNode
}

/** Week and month views: one row per employee. */
export const TeamSummaryTable = ({ filters, summary, employees, toolbar }: TeamSummaryTableProps) => {
  const { view, page, setPage, setEmployeeId } = filters
  const { weekReport, weekRows, weekPages, weekPageRows } = summary

  return (
    <div className={tableFrameClass}>
      {toolbar}
      {weekReport.isLoading ? (
        <TableSkeleton columns={10} rows={8} label="Loading attendance" />
      ) : weekReport.error ? (
        <ErrorState message={getApiErrorMessage(weekReport.error, 'Could not load attendance.')} />
      ) : weekRows.length === 0 ? (
        <EmptyState message={`No attendance for this ${view}.`} />
      ) : (
        <div
          className={`table-scroll overflow-x-auto transition-opacity ${weekReport.isPlaceholderData ? tableBusyClass : ''}`}
          aria-busy={weekReport.isPlaceholderData}
        >
          <table className={tableClass}>
            <thead className={theadClass}>
              <tr>
                <th className={thClass}>Employee</th>
                <th className={thClass}>Department</th>
                <th className={`${thClass} text-right`}>Present</th>
                <th className={`${thClass} text-right`}>Late</th>
                <th className={`${thClass} text-right`}>Early checkout</th>
                <th className={`${thClass} text-right`}>Absent</th>
                <th className={`${thClass} text-right`}>Permission leave</th>
                <th className={`${thClass} text-right`}>Half day permission</th>
                <th className={`${thClass} text-right`}>LOP leave</th>
                <th className={`${thClass} text-right`}>Worked hrs</th>
                <th className={`${thClass} text-right`}>Action</th>
              </tr>
            </thead>
            <tbody className={tbodyClass}>
              {weekPageRows.map((row, index) => (
                <tr key={row.employeeId} className={trClass}>
                  <td className={tdClass}>
                    <PersonCell
                      name={row.name}
                      src={(() => {
                        const person = employees?.find((item) => item.id === row.employeeId)
                        return employeePhotoSrc(row.employeeId, person?.profilePhotoUrl)
                      })()}
                      seed={index}
                      secondary={row.employeeCode}
                    />
                  </td>
                  <td className={`${tdClass} text-on-surface-variant`}>{row.department ?? '—'}</td>
                  <td className={`${tdClass} text-right tabular-nums font-semibold text-on-surface`}>
                    {row.present + row.late + row.earlyCheckout}
                  </td>
                  {[row.late, row.earlyCheckout].map((value, i) => (
                    <td
                      key={i}
                      className={`${tdClass} text-right tabular-nums ${value > 0 ? 'text-on-surface' : 'text-on-surface-variant'}`}
                    >
                      {value}
                    </td>
                  ))}
                  <td
                    className={`${tdClass} text-right tabular-nums ${row.absent > 0 ? 'font-semibold text-danger-text' : 'text-on-surface-variant'}`}
                  >
                    {row.absent}
                  </td>
                  {[row.permissionLeave, row.halfDayPermission, row.lopLeave].map((value, i) => (
                    <td
                      key={i}
                      className={`${tdClass} text-right tabular-nums ${value > 0 ? 'text-on-surface' : 'text-on-surface-variant'}`}
                    >
                      {value ?? 0}
                    </td>
                  ))}
                  <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface`}>
                    {row.workMinutes > 0 ? formatMinutes(row.workMinutes) : '—'}
                  </td>
                  <td className={`${tdClass} text-right`}>
                    <button
                      type="button"
                      onClick={() => {
                        setEmployeeId(row.employeeId)
                        setPage(1)
                      }}
                      className={buttonClass('secondary', 'sm')}
                      aria-label={`View ${row.name}'s days`}
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <TableFooter
        total={weekRows.length}
        rangeStart={weekRows.length > 0 ? (page - 1) * PAGE_SIZE + 1 : 0}
        rangeEnd={Math.min(weekRows.length, page * PAGE_SIZE)}
        noun="employees"
        page={page}
        totalPages={weekPages}
        onPageChange={setPage}
        compact
      />
    </div>
  )
}
