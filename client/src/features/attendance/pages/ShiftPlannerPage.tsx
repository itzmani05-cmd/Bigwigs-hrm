import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import ApprovalsTab from '@/features/shifts/components/ApprovalsTab'
import MyShiftsTab from '@/features/shifts/components/MyShiftsTab'
import PlanTab from '@/features/shifts/components/PlanTab'
import type { ShiftRequest } from '@/features/shifts/api/shiftPlannerApi'
import PageHeader from '@/shared/components/ui/PageHeader'
import Tabs from '@/shared/components/ui/Tabs'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'

type Tab = 'mine' | 'approvals' | 'plan'

/**
 * Shift requests and swaps for employees; approvals and bulk/rotation planning
 * for HR. Admin and Super Admin only oversee, so they get just the approvals.
 */
const ShiftPlannerPage = () => {
  const { hasPermission, profile } = useAuth()
  const isAdmin = (profile?.roles ?? []).some((role) => role === 'Admin' || role === 'Super Admin')
  const canPlan = hasPermission('shifts:update') && !isAdmin
  const [tab, setTab] = useState<Tab>(isAdmin ? 'approvals' : 'mine')

  // Cheap enough to always load: it drives the count on the Approvals tab.
  const approvals = useQuery({
    queryKey: ['shift-requests', 'approvals'],
    queryFn: async () => (await api.get<ShiftRequest[]>('/shift-requests/approvals')).data,
  })

  const tabs = [
    ...(isAdmin ? [] : [{ id: 'mine' as const, label: 'My shifts' }]),
    { id: 'approvals' as const, label: 'Approvals', count: approvals.data?.length },
    ...(canPlan ? [{ id: 'plan' as const, label: 'Plan shifts' }] : []),
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Shift planner"
        subtitle={
          isAdmin
            ? 'Review and decide shift change and swap requests.'
            : 'Ask for a shift change or swap, approve requests, and plan shifts for many people.'
        }
      />
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
      {tab === 'mine' && !isAdmin && <MyShiftsTab />}
      {tab === 'approvals' && <ApprovalsTab />}
      {tab === 'plan' && canPlan && <PlanTab />}
    </div>
  )
}

export default ShiftPlannerPage
