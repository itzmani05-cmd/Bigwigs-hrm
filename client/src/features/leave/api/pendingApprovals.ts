import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { api, toastApiError } from '@/shared/api/client'
import type { LeaveRequest } from '@/shared/types/api'

const PENDING_APPROVALS_KEY = ['leave-requests-pending'] as const

/** Leave requests waiting on the signed-in user. Shared by the greeting, tiles and approvals card. */
export const usePendingApprovals = () => {
  const { hasPermission } = useAuth()
  const enabled = hasPermission('leave-requests:approve')
  return {
    enabled,
    ...useQuery({
      queryKey: PENDING_APPROVALS_KEY,
      queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests/pending-approvals')).data,
      enabled,
    }),
  }
}

/** Approve / reject, removing the row from the list straight away and rolling back on failure. */
export const useDecideLeave = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'approve' | 'reject' }) =>
      api.post(`/leave-requests/${id}/${action}`),
    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: PENDING_APPROVALS_KEY })
      const previous = queryClient.getQueryData<LeaveRequest[]>(PENDING_APPROVALS_KEY)
      queryClient.setQueryData<LeaveRequest[]>(PENDING_APPROVALS_KEY, (list) =>
        list?.filter((request) => request.id !== id),
      )
      return { previous }
    },
    onSuccess: (_data, { action }) => {
      toast.success(`Leave request ${action === 'approve' ? 'approved' : 'rejected'}`)
    },
    onError: (error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(PENDING_APPROVALS_KEY, context.previous)
      toastApiError(error, 'Could not update leave request.')
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: PENDING_APPROVALS_KEY }),
  })
}
