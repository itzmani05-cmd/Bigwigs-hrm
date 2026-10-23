import { Eye, EyeOff } from 'lucide-react'

interface PasswordToggleProps {
  visible: boolean
  onToggle: () => void
}

/** Show/hide button for a password field. Reachable by keyboard. */
const PasswordToggle = ({ visible, onToggle }: PasswordToggleProps) => (
  <button
    type="button"
    onClick={onToggle}
    className="cursor-pointer rounded-control text-outline transition-colors hover:text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    aria-label={visible ? 'Hide password' : 'Show password'}
    aria-pressed={visible}
  >
    {visible ? <EyeOff size={20} strokeWidth={1.75} /> : <Eye size={20} strokeWidth={1.75} />}
  </button>
)

export default PasswordToggle
