import { CircleAlert } from 'lucide-react'

/** An inline error banner for form-level failures (e.g. wrong password). */
const FormAlert = ({ message }: { message?: string | null }) => {
  if (!message) return null
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-control border border-danger-text/30 bg-danger-text/5 p-3 text-sm text-danger-text"
    >
      <CircleAlert size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}

export default FormAlert
