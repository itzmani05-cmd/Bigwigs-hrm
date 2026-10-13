/** An inline error banner for form-level failures (e.g. wrong password). */
const FormAlert = ({ message }: { message?: string | null }) => {
  if (!message) return null
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded border border-danger-text/30 bg-danger-text/5 p-3 text-sm text-danger-text"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        error
      </span>
      <span>{message}</span>
    </div>
  )
}

export default FormAlert
