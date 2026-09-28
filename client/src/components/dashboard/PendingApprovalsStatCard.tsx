import { useQuery } from '@tanstack/react-query'
import { ClipboardList } from 'lucide-react'
import StatTile from '../../components/ui/StatTile'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import type { LeaveRequest } from '../../types/api'

const PendingApprovalsStatCard = () => {
  const { hasPermission } = useAuth()
  const canApprove = hasPermission('leave-requests:approve')

  const pendingApprovals = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests/pending-approvals')).data,
    enabled: canApprove,
  })

  if (!canApprove) return null

  return (
    <StatTile icon={ClipboardList} tone="danger" label="Pending Approvals" value={pendingApprovals.data?.length ?? '—'} />
  )
}

export default PendingApprovalsStatCard
