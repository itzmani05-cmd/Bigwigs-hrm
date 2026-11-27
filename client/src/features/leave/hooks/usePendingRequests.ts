import { dayKey, overlaps, type PendingRequest } from '@/features/leave/utils/pendingRequests'
import { api } from '@/shared/api/client'
import type { Employee, LeaveRequest, PaginatedResult } from '@/shared/types/api'
import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

/** The pending requests, plus the company-wide leave and people used to judge each one. */
export const usePendingRequests = ({ canReadAll, canReadPeople }: { canReadAll: boolean; canReadPeople: boolean }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => (await api.get<PendingRequest[]>('/leave-requests/pending-approvals')).data,
  })
  // Everything decided or planned, for the figures, overlaps and"who else is away".
  const all = useQuery({
    queryKey: ['leave-requests-all', 'board'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests', { params: { limit: 500 } })).data,
    enabled: canReadAll,
  })
  const directory = useQuery({
    queryKey: ['employees', 'directory'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
    enabled: canReadPeople,
  })

  const today = useMemo(() => new Date(new Date().setHours(0, 0, 0, 0)), [])

  const pending = useMemo(
    () =>
      [...(data ?? [])].sort(
        (a, b) => dayKey(a.startDate).localeCompare(dayKey(b.startDate)) || a.appliedAt.localeCompare(b.appliedAt),
      ),
    [data],
  )

  // Pending and approved leave of everyone, one entry per request, for overlap checks.
  const planned = useMemo(() => {
    const byId = new Map<string, LeaveRequest>()
    for (const request of [...(all.data ?? []), ...pending]) {
      if (request.status === 'PENDING' || request.status === 'APPROVED') byId.set(request.id, request)
    }
    return [...byId.values()]
  }, [all.data, pending])

  const clashesWith = (request: LeaveRequest) =>
    planned.filter(
      (other) =>
        other.id !== request.id &&
        other.employeeId !== request.employeeId &&
        Boolean(request.employee.departmentId) &&
        other.employee.departmentId === request.employee.departmentId &&
        overlaps(request, other),
    )

  return { pending, all, directory, today, clashesWith, isLoading, error }
}
