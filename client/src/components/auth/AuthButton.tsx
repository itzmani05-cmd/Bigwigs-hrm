import { Loader2 } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface AuthButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  loading?: boolean
  loadingText?: string
  children: ReactNode
}

/** The primary submit button shared by every auth page. */
const AuthButton = ({ loading = false, loadingText, children, disabled, className, ...props }: AuthButtonProps) => (
  <button
    type="submit"
    disabled={disabled || loading}
    aria-busy={loading}
    className={`flex w-full items-center justify-center gap-2 rounded-full border border-transparent bg-primary px-4 py-3 text-base font-semibold text-on-primary shadow-md shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-container hover:shadow-lg active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-wait disabled:opacity-80 ${className ?? ''}`}
    {...props}
  >
    {loading ? (
      <>
        <Loader2 size={18} className="animate-spin" aria-hidden="true" />
        {loadingText}
      </>
    ) : (
      children
    )}
  </button>
)

export default AuthButton
