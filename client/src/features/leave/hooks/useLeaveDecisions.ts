import type { PendingRequest } from '@/features/leave/utils/pendingRequests'
import { api, toastApiError } from '@/shared/api/client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { type Dispatch, type SetStateAction, useState } from 'react'
import { toast } from 'sonner'

export type LeaveDecision = 'approve' | 'reject' | 'send-back'

type Options = {
  comments: Record<string, string>
  visible: PendingRequest[]
  setChecked: Dispatch<SetStateAction<Set<string>>>
  setSelectedId: (id: string | null) => void
}

/** Approving, rejecting and sending back: one request at a time, or approving all ticked ones. */
export const useLeaveDecisions = ({ comments, visible, setChecked, setSelectedId }: Options) => {
  const queryClient = useQueryClient()
  const [decided, setDecided] = useState<Record<string, LeaveDecision>>({})

  const decide = useMutation({
    mutationFn: async ({ id, action }: { id: string; action: LeaveDecision }) =>
      api.post(`/leave-requests/${id}/${action}`, { comments: comments[id] || undefined }),
      onSuccess: (_data, { id, action }) => {
        setDecided((previous) => ({ ...previous, [id]: action }))
        queryClient.invalidateQueries({ queryKey: ['leave-requests-pending'] })
        queryClient.invalidateQueries({ queryKey: ['leave-requests-all'] })
        setChecked((previous) => {
          const next = new Set(previous)
          next.delete(id)
          return next
        })
        // Move on to the next request in the list.
        const index = visible.findIndex((request) => request.id === id)
        setSelectedId(visible[index + 1]?.id ?? visible[index - 1]?.id ?? null)
        toast.success(`Leave request ${action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'sent back'}`)
      },
      onError: (err) => toastApiError(err, 'Could not update leave request.'),
    })

  const approveSelected = useMutation({
    mutationFn: async (ids: string[]) => {
      for (const id of ids) await api.post(`/leave-requests/${id}/approve`, {})
    },
    onSuccess: (_data, ids) => {
      setChecked(new Set())
      toast.success(`${ids.length} leave request${ids.length === 1 ? '' : 's'} approved`)
    },
    onError: (err) => toastApiError(err, 'Could not approve every selected request.'),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-pending'] })
      queryClient.invalidateQueries({ queryKey: ['leave-requests-all'] })
    },
  })

  return { decided, decide, approveSelected }
}
