import { useState, type FormEvent } from 'react'
import { Modal } from '@/shared/components/ui/Modal'
import type { BoardGroup } from '@/shared/types/api'
import { buttonClass } from '@/shared/components/ui/Button'
import { inputClass } from '@/shared/components/ui/formStyles'

export interface NewTaskInput {
  groupId: string
  title: string
  description?: string
  priority: string
  dueDate?: string
}

const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']

const PRIORITY_DOT: Record<string, string> = {
  LOW: 'bg-outline',
  MEDIUM: 'bg-info',
  HIGH: 'bg-warning',
  URGENT: 'bg-danger',
}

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
    <Modal
      title="New task"
      subtitle="Add a task to the board. You can assign people and add details afterwards."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
          <span>
            Title{' '}
            <span className="text-danger-text" aria-hidden="true">
              *
            </span>
          </span>
          <input
            autoFocus
            required
            maxLength={255}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs to be done?"
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
          <span>
            Description <span className="font-normal text-on-surface-variant">(optional)</span>
          </span>
          <textarea
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Add context, links or acceptance criteria"
            className={`${inputClass} resize-none`}
          />
        </label>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="mb-1.5 text-sm font-semibold text-on-surface">Priority</legend>
          <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Priority">
            {PRIORITIES.map((option) => {
              const selected = priority === option
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setPriority(option)}
                  className={`flex items-center justify-center gap-1.5 rounded-control border px-2 py-2 text-sm font-semibold transition duration-150 ${
                    selected
                      ? 'border-primary bg-primary/10 text-primary shadow-sm'
                      : 'border-border-base bg-surface-container-lowest text-on-surface-variant hover:border-outline-variant hover:text-on-surface'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${PRIORITY_DOT[option]}`} aria-hidden="true" />
                  {option.charAt(0) + option.slice(1).toLowerCase()}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
            Due date
            <input
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <div className="-mx-5 -mb-4 flex justify-end gap-2 border-t border-border-base bg-surface-container-low px-5 py-3">
          <button type="button" onClick={onClose} className={buttonClass('secondary')}>
            Cancel
          </button>
          <button type="submit" disabled={submitting || !title.trim()} className={buttonClass('primary')}>
            {submitting ? 'Creating…' : 'Create task'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default NewTaskModal
