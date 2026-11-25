import { CircleAlert } from 'lucide-react'

/** An inline error banner for form-level failures (e.g. wrong password). */
const FormAlert = ({ message }: { message?: string | null }) => {
  if (!message) return null
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-control border border-danger-text/25 border-l-4 border-l-danger-text bg-danger-text/5 px-3 py-2.5 text-sm font-medium text-danger-text"
    >
      <CircleAlert size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}

export default FormAlert
