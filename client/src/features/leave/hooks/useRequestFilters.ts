import { PAGE, type PendingRequest } from '@/features/leave/utils/pendingRequests'
import { useState } from 'react'

/** Leave type and team filters, with the "load more" paging of the filtered list. */
export const useRequestFilters = (pending: PendingRequest[]) => {
  const [typeFilter, setTypeFilter] = useState('')
  const [teamFilter, setTeamFilter] = useState('')
  const [shown, setShown] = useState(PAGE)

  const typeOptions = [...new Set(pending.map((request) => request.leaveType.name))]
  const teamOptions = [
    ...new Map(
      pending
        .filter((request) => request.employee.department)
        .map((request) => [request.employee.departmentId, request.employee.department!.name]),
    ).entries(),
  ]
  const visible = pending.filter(
    (request) =>
      (!typeFilter || request.leaveType.name === typeFilter) &&
      (!teamFilter || request.employee.departmentId === teamFilter),
  )
  const page = visible.slice(0, shown)

  const filterByType = (value: string) => {
    setTypeFilter(value)
    setShown(PAGE)
  }
  const filterByTeam = (value: string) => {
    setTeamFilter(value)
    setShown(PAGE)
  }
  const loadMore = () => setShown((count) => count + PAGE)

  return { typeFilter, teamFilter, typeOptions, teamOptions, visible, page, filterByType, filterByTeam, loadMore }
}
