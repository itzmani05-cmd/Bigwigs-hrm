import { useState, type FormEvent } from 'react'
import { Modal } from '../ui/Modal'
import type { BoardGroup } from '../../types/api'

export interface NewTaskInput {
  groupId: string
  title: string
  description?: string
  priority: string
  dueDate?: string
}

const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const NewTaskModal = ({
  groups,
  submitting,
  onSubmit,
  onClose,
}: {
  groups: BoardGroup[]
  submitting: boolean
  onSubmit: (input: NewTaskInput) => void
  onClose: () => void
}) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [groupId, setGroupId] = useState(groups[0]?.id ?? '')
  const [priority, setPriority] = useState('MEDIUM')
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim() || !groupId) return
    onSubmit({
      groupId,
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || undefined,
    })
  }

  return (
    <Modal title="New task" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
          Title
          <input autoFocus required maxLength={255} value={title} onChange={(event) => setTitle(event.target.value)} className={inputClass} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
          Description <span className="sr-only">(optional)</span>
          <textarea rows={3} value={description} onChange={(event) => setDescription(event.target.value)} className={`${inputClass} resize-none`} />
        </label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
            Column
            <select value={groupId} onChange={(event) => setGroupId(event.target.value)} className={inputClass}>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
            Priority
            <select value={priority} onChange={(event) => setPriority(event.target.value)} className={inputClass}>
              {PRIORITIES.map((option) => (
                <option key={option} value={option}>
                  {option.charAt(0) + option.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
            Due date
            <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className={inputClass} />
          </label>
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border-base px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting || !title.trim()}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
          >
            {submitting ? 'Creating…' : 'Create task'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default NewTaskModal
