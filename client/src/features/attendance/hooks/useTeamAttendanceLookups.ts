import { api } from '@/shared/api/client'
import type { Department, Employee, PaginatedResult, Shift } from '@/shared/types/api'
import { useQuery } from '@tanstack/react-query'

/** Departments, shifts and employees used to label and filter attendance rows. */
export const useTeamAttendanceLookups = () => {
  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
  })

  const { data: shifts } = useQuery({
    queryKey: ['shifts'],
    queryFn: async () => (await api.get<Shift[]>('/shifts')).data,
  })

  const { data: employees } = useQuery({
    queryKey: ['employees', 'for-attendance-filter'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 500 } })).data.items,
  })

  return { departments, shifts, employees }
}
