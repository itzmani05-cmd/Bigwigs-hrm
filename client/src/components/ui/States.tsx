import { AlertCircle, Inbox } from 'lucide-react'

export const ErrorState = ({ message }: { message: string }) => (
  <div className="flex items-center gap-2 rounded-lg border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger-text">
    <AlertCircle size={16} />
    {message}
  </div>
)

/**
 * Plain centered message — no box of its own, so it sits cleanly inside a
 * card or table card instead of drawing a second border inside the first.
 */
export const EmptyState = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center text-sm text-on-surface-variant">
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-outline">
      <Inbox size={18} />
    </span>
    {message}
  </div>
)
