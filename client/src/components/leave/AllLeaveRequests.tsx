import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { api, getApiErrorMessage } from '../../lib/api'
import { formatDate } from '../../lib/format'
import type { LeaveRequest } from '../../types/api'
import Badge from '../ui/Badge'
import { TableSkeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/States'
import { leaveInputClass } from './leaveTypeIcons'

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
      <div className="flex flex-col gap-2 border-b border-border-base p-4 sm:flex-row">
        <input
          className={leaveInputClass}
          placeholder="Search by name or employee ID"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search leave requests"
        />
        <select className={`${leaveInputClass} sm:w-48`} value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Status">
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
            <thead className="border-b border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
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
                <tr key={request.id} className="hover:bg-surface-container-low">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-on-surface">{employeeLabel(request)}</p>
                    <p className="text-xs text-on-surface-variant">{request.employee.employeeCode}</p>
                  </td>
                  <td className="px-5 py-3 text-on-surface">{request.leaveType.name}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">
                    {request.startDate.slice(0, 10) === request.endDate.slice(0, 10)
                      ? formatDate(request.startDate)
                      : `${formatDate(request.startDate)} – ${formatDate(request.endDate)}`}
                  </td>
                  <td className="px-5 py-3 text-on-surface">{request.isHalfDay ? '½' : Number(request.durationDays)}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">{formatDate(request.appliedAt)}</td>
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
