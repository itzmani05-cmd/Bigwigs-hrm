import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Inbox } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { buttonClass } from '@/shared/components/ui/Button'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { inputClass } from '@/shared/components/ui/formStyles'
import { Modal } from '@/shared/components/ui/Modal'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import RequestRow from './RequestRow'
import type { ShiftRequest } from '@/features/shifts/api/shiftPlannerApi'

/** Asks HR for an optional reason before rejecting, so the employee knows why. */
const RejectModal = ({
  request,
  pending,
  onConfirm,
  onClose,
}: {
  request: ShiftRequest
  pending: boolean
  onConfirm: (note: string) => void
  onClose: () => void
}) => {
  const [note, setNote] = useState('')
  return (
    <Modal
      title="Reject this request?"
      subtitle={`${request.requester.name} will be told it was rejected.`}
      onClose={onClose}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onConfirm(note.trim())
        }}
        className="space-y-4"
      >
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-on-surface">Reason (optional)</span>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={500}
            rows={3}
            autoFocus
            className={inputClass}
            placeholder="e.g. Not enough cover on that shift"
          />
        </label>
        <div className="-mx-5 -mb-4 flex justify-end gap-2 border-t border-border-base bg-surface-container-low px-5 py-3">
          <button type="button" onClick={onClose} className={buttonClass('secondary')}>
            Cancel
          </button>
          <button type="submit" disabled={pending} className={buttonClass('danger')}>
            {pending ? 'Rejecting…' : 'Reject request'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

/** Requests waiting for this person (HR) to approve or reject. */
const ApprovalsTab = () => {
  const queryClient = useQueryClient()
  const [rejecting, setRejecting] = useState<ShiftRequest | null>(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['shift-requests', 'approvals'],
    queryFn: async () => (await api.get<ShiftRequest[]>('/shift-requests/approvals')).data,
  })

  const decide = useMutation({
    mutationFn: ({ id, approve, note }: { id: string; approve: boolean; note?: string }) =>
      api.post(`/shift-requests/${id}/decision`, { approve, note: note || undefined }),
    onSuccess: (_res, { approve }) => {
      toast.success(approve ? 'Request approved and scheduled' : 'Request rejected')
      setRejecting(null)
      void queryClient.invalidateQueries({ queryKey: ['shift-requests'] })
      void queryClient.invalidateQueries({ queryKey: ['shift-assignments'] })
    },
    onError: (err) => toastApiError(err, 'Could not save the decision.'),
  })

  return (
    <Card>
      <CardHeader
        title="Waiting for your approval"
        subtitle="Approving writes the change into the schedule straight away."
      />
      {isLoading ? (
        <ListSkeleton label="Loading requests" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load requests.')} />
      ) : !data?.length ? (
        <EmptyState icon={Inbox} message="Nothing to approve" hint="Requests from your team show up here." />
      ) : (
        <ul>
          {data.map((request) => (
            <RequestRow key={request.id} request={request}>
              <button
                type="button"
                disabled={decide.isPending}
                onClick={() => decide.mutate({ id: request.id, approve: true })}
                className={buttonClass('primary', 'sm')}
              >
                Approve
              </button>
              <button
                type="button"
                disabled={decide.isPending}
                onClick={() => setRejecting(request)}
                className={buttonClass('secondary', 'sm')}
              >
                Reject
              </button>
            </RequestRow>
          ))}
        </ul>
      )}

      {rejecting && (
        <RejectModal
          request={rejecting}
          pending={decide.isPending}
          onClose={() => setRejecting(null)}
          onConfirm={(note) => decide.mutate({ id: rejecting.id, approve: false, note })}
        />
      )}
    </Card>
  )
}

export default ApprovalsTab
