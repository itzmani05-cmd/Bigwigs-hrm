import { useQuery } from '@tanstack/react-query'
import { Building2 } from 'lucide-react'
import StatTile from '../../components/ui/StatTile'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import type { Department } from '../../types/api'

const DepartmentsStatCard = () => {
  const { hasPermission } = useAuth()
  const canDepartments = hasPermission('departments:read')

  const departments = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
    enabled: canDepartments,
  })

  if (!canDepartments) return null

  return <StatTile icon={Building2} tone="secondary" label="Departments" value={departments.data?.length ?? '—'} />
}

export default DepartmentsStatCard
