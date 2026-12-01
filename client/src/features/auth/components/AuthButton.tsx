import { Loader2 } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface AuthButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  loading?: boolean
  loadingText?: string
  /** The trailing arrow; off for a button that leads with its own icon. */
  arrow?: boolean
  children: ReactNode
}

/** The primary submit button shared by every auth page. */
const AuthButton = ({
  loading = false,
  loadingText,
  arrow = true,
  children,
  disabled,
  className,
  ...props
}: AuthButtonProps) => (
  <button
    type="submit"
    disabled={disabled || loading}
    aria-busy={loading}
    className={`ui-btn-cta ${arrow ? 'ui-btn-arrow' : ''} flex w-full items-center justify-center gap-2 group rounded-full border border-transparent bg-on-surface px-4 py-3.5 text-base font-semibold text-surface-container-lowest shadow-md shadow-black/20 transition hover:-translate-y-0.5 hover:brightness-125 hover:shadow-xl active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-on-surface focus:ring-offset-2 disabled:cursor-wait disabled:opacity-80 ${className ?? ''}`}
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
