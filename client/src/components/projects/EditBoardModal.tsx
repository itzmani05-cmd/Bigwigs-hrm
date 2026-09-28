import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import Modal from '../ui/Modal'
import { api, toastApiError } from '../../lib/api'
import type { Board } from '../../types/api'

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const EditBoardModal = ({
  board,
  projectId,
  onClose,
}: {
  board: Board
  projectId: string
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [name, setName] = useState(board.name)
  const [description, setDescription] = useState(board.description ?? '')

  const updateMutation = useMutation({
    mutationFn: async () =>
      (await api.patch<Board>(`/boards/${board.id}`, { name, description: description || undefined })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards', projectId] })
      queryClient.invalidateQueries({ queryKey: ['board', board.id] })
      onClose()
      toast.success('Board updated')
    },
    onError: (error) => toastApiError(error, 'Could not update the board.'),
  })

  return (
    <Modal title="Edit Board" onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          updateMutation.mutate()
        }}
      >
        <label className="block">
          <span className="mb-1 block text-body-semibold text-on-surface">Board name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} className={inputClass} required />
        </label>
        <label className="block">
          <span className="mb-1 block text-body-semibold text-on-surface">Description</span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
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
            disabled={updateMutation.isPending || !name.trim()}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
          >
            {updateMutation.isPending ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default EditBoardModal
