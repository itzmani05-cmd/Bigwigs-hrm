import { EXIT_STATUS_LABEL, type EmployeeExit, withdrawExit } from '@/features/exit/api/exit'
import { OPEN_STATUSES, day, lastDayOf, pillButton } from '@/features/exit/utils/exitProgress'
import { toastApiError } from '@/shared/api/client'
import { Modal } from '@/shared/components/ui/Modal'
import { formatDate } from '@/shared/utils/format'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { useState } from 'react'
import { toast } from 'sonner'

/** Keep one of several open resignations from the same person and withdraw the rest. */
export const ResolveDuplicateDialog = ({ group, onClose }: { group: EmployeeExit[]; onClose: () => void }) => {
  const queryClient = useQueryClient()
  // The one furthest along is the natural keeper.
  const furthest = [...group].sort((a, b) => OPEN_STATUSES.indexOf(b.status) - OPEN_STATUSES.indexOf(a.status))[0]
  const [keepId, setKeepId] = useState(furthest.id)

  const resolve = useMutation({
    mutationFn: async () => {
      for (const exit of group.filter((item) => item.id !== keepId)) await withdrawExit(exit.id)
    },
    onSuccess: () => {
      toast.success('Duplicate withdrawn')
      onClose()
    },
    onError: (err) => toastApiError(err, 'Could not withdraw the duplicate.'),
    onSettled: () => void queryClient.invalidateQueries({ queryKey: ['exit'] }),
  })

  return (
    <Modal
      title="Resolve duplicate resignations"
      subtitle={`${group[0].employee.name} has ${group.length} open resignations. Choose the one to keep.`}
      onClose={onClose}
    >
      <div className="space-y-2" role="radiogroup" aria-label="Resignation to keep">
        {group.map((exit) => (
          <label
            key={exit.id}
            className={`flex cursor-pointer items-center gap-3 rounded-surface border px-4 py-3 transition ${keepId === exit.id ? 'border-accent bg-accent-tint-2' : 'border-border-base hover:border-outline'}`}
          >
            <input
              type="radio"
              name="keep-exit"
              checked={keepId === exit.id}
              onChange={() => setKeepId(exit.id)}
              className="h-4 w-4 accent-accent"
            />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-on-surface">
                Last day {format(day(lastDayOf(exit)), 'd MMM yyyy')} · {EXIT_STATUS_LABEL[exit.status]}
              </span>
              <span className="block truncate text-xs text-on-surface-variant">
                Submitted {formatDate(exit.submittedAt)} · {exit.reason}
              </span>
            </span>
          </label>
        ))}
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={onClose} className={`${pillButton} text-on-surface-variant hover:bg-page`}>
          Cancel
        </button>
        <button
          type="button"
          disabled={resolve.isPending}
          onClick={() => resolve.mutate()}
          className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}
        >
          {resolve.isPending
            ? 'Withdrawing…'
            : `Keep this one, withdraw ${group.length - 1 === 1 ? 'the other' : 'the others'}`}
        </button>
      </div>
    </Modal>
  )
}
