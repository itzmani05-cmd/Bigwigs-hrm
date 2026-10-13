interface PasswordToggleProps {
  visible: boolean
  onToggle: () => void
}

/** Show/hide button for a password field. Reachable by keyboard. */
const PasswordToggle = ({ visible, onToggle }: PasswordToggleProps) => (
  <button
    type="button"
    onClick={onToggle}
    className="cursor-pointer rounded text-outline transition-colors hover:text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    aria-label={visible ? 'Hide password' : 'Show password'}
    aria-pressed={visible}
  >
    <span className="material-symbols-outlined text-[20px]">{visible ? 'visibility_off' : 'visibility'}</span>
  </button>
)

export default PasswordToggle
