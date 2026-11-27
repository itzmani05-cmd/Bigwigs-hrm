import { useConfirm } from '@/shared/context/confirmContext'
import { Trash2 } from 'lucide-react'

const DeleteTaskButton = ({
  title,
  disabled,
  onDelete,
}: {
  title: string
  disabled: boolean
  onDelete: () => void
}) => {
  const confirm = useConfirm()

  return (
    <button
      type="button"
      onClick={async () => {
        if (
          await confirm({
            title: `Delete "${title}"?`,
            message: 'This removes its comments and attachments too.',
            confirmLabel: 'Delete',
          })
        ) {
          onDelete()
        }
      }}
      disabled={disabled}
      className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text disabled:opacity-60"
      aria-label="Delete task"
    >
      <Trash2 size={16} />
    </button>
  )
}

export default DeleteTaskButton
