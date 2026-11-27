import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import type { LeaveRequest } from '@/shared/types/api'
import Badge from '@/shared/components/ui/Badge'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { filterFieldClass, SearchInput } from '@/shared/components/ui/FilterBar'

const STATUSES = [
  { value: '', label: 'All statuses' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'SENT_BACK', label: 'Sent back' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

const employeeLabel = (request: LeaveRequest) =>
  request.employee.displayName || [request.employee.firstName, request.employee.lastName].filter(Boolean).join(' ')

/** Every leave request across the company, newest first, filterable by status and name. */
const AllLeaveRequests = () => {
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')

  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-requests-all', status],
    queryFn: async () =>
      (await api.get<LeaveRequest[]>('/leave-requests', { params: { status: status || undefined } })).data,
  })

  const needle = search.trim().toLowerCase()
  const rows = (data ?? []).filter(
    (request) =>
      !needle ||
      employeeLabel(request).toLowerCase().includes(needle) ||
      request.employee.employeeCode.toLowerCase().includes(needle),
  )

  return (
    <div className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
      <div className="filter-bar flex flex-col gap-3 border-b border-border-base p-4 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by name or employee ID"
          aria-label="Search leave requests"
          className="sm:max-w-sm"
        />
        <select
          className={`${filterFieldClass} sm:w-48`}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          aria-label="Status"
        >
          {STATUSES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <TableSkeleton rows={6} label="Loading leave requests" />
      ) : error ? (
        <div className="p-5">
          <ErrorState message={getApiErrorMessage(error, 'Could not load leave requests.')} />
        </div>
      ) : rows.length === 0 ? (
        <div className="p-5">
          <EmptyState message="No leave requests match." hint="Try a different status or date range." />
        </div>
      ) : (
        <div className="table-scroll overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
              <tr>
                <th className="px-5 py-3">Employee</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Dates</th>
                <th className="px-5 py-3">Days</th>
                <th className="px-5 py-3">Applied</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {rows.map((request) => (
                <tr key={request.id} className="hover:bg-primary/5">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-on-surface">{employeeLabel(request)}</p>
                    <p className="text-xs text-on-surface-variant font-mono">{request.employee.employeeCode}</p>
                  </td>
                  <td className="px-5 py-3 text-on-surface">{request.leaveType.name}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">
                    {request.startDate.slice(0, 10) === request.endDate.slice(0, 10)
                      ? formatDate(request.startDate)
                      : `${formatDate(request.startDate)} – ${formatDate(request.endDate)}`}
                  </td>
                  <td className="px-5 py-3 text-on-surface">
                    {request.isHalfDay ? '½' : Number(request.durationDays)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">
                    {formatDate(request.appliedAt)}
                  </td>
                  <td className="px-5 py-3">
                    <Badge status={request.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AllLeaveRequests
