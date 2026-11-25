import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { Shift } from '@/shared/types/api'

export type PickableShift = Pick<Shift, 'id' | 'name' | 'code' | 'startTime' | 'endTime' | 'isOvernight'>

/** Active shifts anyone may choose from (employees cannot read /shifts). */
export const useShiftChoices = () =>
  useQuery({
    queryKey: ['shift-requests', 'shifts'],
    queryFn: async () => (await api.get<PickableShift[]>('/shift-requests/shifts')).data,
    staleTime: 5 * 60 * 1000,
  })

export interface MyScheduleItem {
  id: string
  shift: PickableShift
  effectiveFrom: string
  effectiveTo: string | null
}

export type RequestStatus = 'PENDING_PARTNER' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'CANCELLED'

export interface ShiftRequest {
  id: string
  type: 'CHANGE' | 'SWAP'
  status: RequestStatus
  requester: { id: string; name: string; employeeCode: string }
  partner: { id: string; name: string; employeeCode: string } | null
  shift: { id: string; name: string; code: string } | null
  effectiveFrom: string
  effectiveTo: string | null
  reason: string | null
  decisionNote: string | null
  createdAt: string
  decidedAt: string | null
  isMine: boolean
  awaitingMyAnswer: boolean
  canDecide: boolean
  canCancel: boolean
}

export interface BulkResult {
  employeeId: string
  ok: boolean
  error?: string
}

export const STATUS_LABEL: Record<RequestStatus, string> = {
  PENDING_PARTNER: 'Waiting for colleague',
  PENDING_APPROVAL: 'Waiting for approval',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  CANCELLED: 'Cancelled',
}

export const personName = (p: { displayName: string | null; firstName: string; lastName: string | null }) =>
  p.displayName || [p.firstName, p.lastName].filter(Boolean).join(' ')
