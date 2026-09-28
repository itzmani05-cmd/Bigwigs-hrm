import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import Modal from '../ui/Modal'
import { api, toastApiError } from '../../lib/api'
import type { ProjectTarget } from '../../types/api'

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const EditProjectTargetModal = ({
  target,
  projectId,
  onClose,
}: {
  target: ProjectTarget
  projectId: string
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState(target.title)
  const [description, setDescription] = useState(target.description ?? '')
  const [targetValue, setTargetValue] = useState(String(target.targetValue))
  const [unit, setUnit] = useState(target.unit ?? '')
  const [dueDate, setDueDate] = useState(target.dueDate ? target.dueDate.slice(0, 10) : '')

  const updateMutation = useMutation({
    mutationFn: async () =>
      (
        await api.patch(`/projects/${projectId}/targets/${target.id}`, {
          title,
          description: description || undefined,
          targetValue: Number(targetValue),
          unit: unit || undefined,
          dueDate: dueDate || undefined,
        })
      ).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project-targets', projectId] })
      onClose()
      toast.success('Target updated')
    },
    onError: (error) => toastApiError(error, 'Could not update the target.'),
  })

  return (
    <Modal title="Edit Target" onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          updateMutation.mutate()
        }}
      >
        <label className="block">
          <span className="mb-1 block text-body-semibold text-on-surface">Title</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} className={inputClass} required />
        </label>
        <label className="block">
          <span className="mb-1 block text-body-semibold text-on-surface">Description</span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={2}
            className={inputClass}
          />
        </label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-body-semibold text-on-surface">Target value</span>
            <input
              type="number"
              step="any"
              value={targetValue}
              onChange={(event) => setTargetValue(event.target.value)}
              className={inputClass}
              required
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-body-semibold text-on-surface">Unit</span>
            <input value={unit} onChange={(event) => setUnit(event.target.value)} className={inputClass} />
          </label>
        </div>
        <label className="block">
          <span className="mb-1 block text-body-semibold text-on-surface">Due date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className={inputClass}
          />
        </label>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={updateMutation.isPending || !title.trim() || !targetValue}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
          >
            {updateMutation.isPending ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default EditProjectTargetModal
