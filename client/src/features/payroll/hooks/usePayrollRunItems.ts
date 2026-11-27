import { fetchRunItems } from '@/features/payroll/api/payroll'
import { PAGE_SIZE, useDebounced } from '@/features/payroll/utils/payrollHelpers'
import type { FilterChip } from '@/shared/components/ui/FilterBar'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'

/** Search, status filter and paging for the employees in one run. */
export const usePayrollRunItems = (runId: string) => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebounced(search)

  const itemsQuery = useQuery({
    queryKey: ['payroll', 'run-items', runId, { search: debouncedSearch, status, page }],
    queryFn: () =>
      fetchRunItems(runId, {
        search: debouncedSearch || undefined,
        status: status || undefined,
        page,
        limit: PAGE_SIZE,
      }),
    placeholderData: keepPreviousData,
  })

  const filterChips: FilterChip[] = []
  if (search)
    filterChips.push({
      label: `Search: ${search}`,
      onRemove: () => {
        setSearch('')
        setPage(1)
      },
    })
  if (status)
    filterChips.push({
      label: `Status: ${status === 'HOLD' ? 'On hold' : 'Calculated'}`,
      onRemove: () => {
        setStatus('')
        setPage(1)
      },
    })

  const items = itemsQuery.data?.items ?? []
  const total = itemsQuery.data?.total ?? 0
  return { search, setSearch, status, setStatus, page, setPage, filterChips, itemsQuery, items, total }
}

export type PayrollRunItems = ReturnType<typeof usePayrollRunItems>
