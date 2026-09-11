import { AlertCircle, Loader2 } from 'lucide-react'

export const Spinner = ({ label = 'Loading...' }: { label?: string }) => (
  <div className="flex items-center justify-center gap-2 py-10 text-sm text-on-surface-variant">
    <Loader2 size={18} className="animate-spin" />
    {label}
  </div>
)

export const ErrorState = ({ message }: { message: string }) => (
  <div className="flex items-center gap-2 rounded-lg border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger">
    <AlertCircle size={16} />
    {message}
  </div>
)

export const EmptyState = ({ message }: { message: string }) => (
  <div className="rounded-lg border border-dashed border-border-base px-4 py-8 text-center text-sm text-on-surface-variant">
    {message}
  </div>
)
