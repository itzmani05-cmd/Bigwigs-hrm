import type { ReactNode } from 'react'
import { AttendanceRecordCard } from './AttendanceRecordCard'
import { AttendanceRow } from './AttendanceRow'
import type { TeamAttendanceFiltersState } from '@/features/attendance/hooks/useTeamAttendanceFilters'
import type { TeamRecords } from '@/features/attendance/hooks/useTeamRecords'
import { shiftIdOfRecord } from '@/features/attendance/utils/attendanceRules'
import { ATTENTION_RANK } from '@/features/attendance/utils/teamAttendance'
import { getApiErrorMessage } from '@/shared/api/client'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import TableFooter from '@/shared/components/ui/TableFooter'
import { tableBusyClass, tableClass, tableFrameClass, tbodyClass, thClass } from '@/shared/components/ui/tableStyles'
import type { Attendance, Department, Shift } from '@/shared/types/api'

interface AttendanceTableProps {
  filters: TeamAttendanceFiltersState
  records: TeamRecords
  departments: Department[] | undefined
  shifts: Shift[] | undefined
  isToday: boolean
  canCorrect: boolean
  toolbar: ReactNode
  onEdit: (record: Attendance) => void
}

/** The day-by-day records, with paging and the day timeline legend. */
export const AttendanceTable = ({
  filters,
  records,
  departments,
  shifts,
  isToday,
  canCorrect,
  toolbar,
  onEdit,
}: AttendanceTableProps) => {
  const { view, page, setPage } = filters
  const { data, isLoading, error, isPlaceholderData, totalPages, rangeStart, rangeEnd } = records
  const departmentName = (id: string | null | undefined) => departments?.find((item) => item.id === id)?.name
  const shiftById = (id: string | null | undefined) => shifts?.find((item) => item.id === id)

  return (
    <div className={tableFrameClass}>
      {toolbar}
      {isLoading ? (
        <TableSkeleton columns={6} rows={8} label="Loading attendance" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load attendance records.')} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState message={isToday ? 'No one has checked in yet today.' : 'No attendance records for this period.'} />
      ) : (
        <>
          <ul className="divide-y divide-border-base lg:hidden">
            {data.items.map((record, index) => (
              <AttendanceRecordCard
                key={record.id}
                record={record}
                index={index}
                canCorrect={canCorrect}
                onEdit={onEdit}
              />
            ))}
          </ul>
          <div
            className={`hidden overflow-x-auto table-scroll transition-opacity lg:block ${isPlaceholderData ? tableBusyClass : ''}`}
            aria-busy={isPlaceholderData}
          >
            <table className={`${tableClass} min-w-[860px]`}>
              <thead className="border-b border-border-base bg-page/70 text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className={thClass}>Employee</th>
                  <th className={thClass}>Status</th>
                  {view !== 'day' && <th className={thClass}>Date</th>}
                  <th className={thClass}>Check in</th>
                  <th className={thClass}>Check out</th>
                  <th className={`${thClass} w-[22%]`}>
                    <span className="flex items-center justify-between">
                      Day{' '}
                      <span className="font-medium normal-case tracking-normal text-outline">06 · 12 · 18 · 22</span>
                    </span>
                  </th>
                  <th className={`${thClass} text-right`}>Worked</th>
                  {canCorrect && (
                    <th className={`${thClass} text-right`}>
                      <span className="sr-only">Actions</span>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className={tbodyClass}>
                {[...data.items]
                  .sort((a, b) =>
                    view === 'day' ? (ATTENTION_RANK[a.status] ?? 3) - (ATTENTION_RANK[b.status] ?? 3) : 0,
                  )
                  .map((record, index) => (
                    <AttendanceRow
                      key={record.id}
                      record={record}
                      index={index}
                      showDate={view !== 'day'}
                      canCorrect={canCorrect}
                      departmentName={departmentName(record.employee?.departmentId)}
                      shift={shiftById(shiftIdOfRecord(record))}
                      isToday={isToday}
                      onEdit={onEdit}
                    />
                  ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <TableFooter
        total={data?.total ?? 0}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        noun="records"
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        compact
      />
      {view === 'day' && data && data.items.length > 0 && (
        <div className="flex items-center justify-end gap-4 border-t border-border-base px-4 py-2 text-xs text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-5 rounded-full bg-chart-2" /> Worked
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-5 rounded-full border border-border-base" /> Shift window
          </span>
        </div>
      )}
    </div>
  )
}
