import { useQuery } from '@tanstack/react-query'
import { UserCheck, Users } from 'lucide-react'
import StatTile from '../../components/ui/StatTile'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import type { PaginatedResult } from '../../types/api'

const WorkforceStatCards = () => {
  const { hasPermission } = useAuth()
  const canEmployees = hasPermission('employees:read')

  const totalEmployees = useQuery({
    queryKey: ['stat-employees-total'],
    queryFn: async () => (await api.get<PaginatedResult<unknown>>('/employees', { params: { limit: 1 } })).data.total,
    enabled: canEmployees,
  })

  const activeEmployees = useQuery({
    queryKey: ['stat-employees-active'],
    queryFn: async () =>
      (await api.get<PaginatedResult<unknown>>('/employees', { params: { limit: 1, employmentStatus: 'ACTIVE' } }))
        .data.total,
    enabled: canEmployees,
  })

  if(!canEmployees) 
    return null

  return (
    <>
      <StatTile icon={Users} tone="info" label="Total Employees" value={totalEmployees.data ?? '—'} />
      <StatTile icon={UserCheck} tone="success" label="Active Employees" value={activeEmployees.data ?? '—'} />
    </>
  )
}

export default WorkforceStatCards
