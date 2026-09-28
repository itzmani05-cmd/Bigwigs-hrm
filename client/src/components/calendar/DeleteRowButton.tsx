import { Trash2 } from 'lucide-react'

const DeleteRowButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Delete"
    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
  >
    <Trash2 size={14} />
  </button>
)

export default DeleteRowButton
