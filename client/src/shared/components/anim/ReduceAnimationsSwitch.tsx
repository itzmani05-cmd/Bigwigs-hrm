import { useReduceAnimationsSetting } from '@/shared/hooks/useReducedMotion'

/** The switch itself: a small toggle that carries its own state label for assistive tech. */
const Toggle = ({ on }: { on: boolean }) => (
  <span
    aria-hidden="true"
    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-150 ${on ? 'bg-accent' : 'bg-border-base'}`}
  >
    <span
      className={`inline-block h-4 w-4 rounded-full bg-on-accent shadow-sm transition-transform duration-150 ${on ? 'translate-x-[18px]' : 'translate-x-0.5'}`}
    />
  </span>
)

/**
 * "Reduce animations": turns every animation in the app down to quick fades, whatever the operating
 * system says. (If the system already asks for reduced motion, that stays in force either way.)
 */
const ReduceAnimationsSwitch = ({ variant = 'card' }: { variant?: 'card' | 'menu' }) => {
  const { enabled, systemReduced, setEnabled } = useReduceAnimationsSetting()

  if (variant === 'menu') {
    return (
      <button
        type="button"
        role="menuitemcheckbox"
        aria-checked={enabled || systemReduced}
        onClick={() => setEnabled(!enabled)}
        className="menu-row flex h-10 w-full items-center justify-between gap-3 rounded-[10px] px-2.5 text-left text-sm font-medium text-on-surface hover:bg-page"
      >
        Reduce animations
        <Toggle on={enabled || systemReduced} />
      </button>
    )
  }

  return (
    <section className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5">
      <h2 className="text-lg font-semibold text-on-surface">Preferences</h2>
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p id="reduce-animations-label" className="text-sm font-semibold text-on-surface">
            Reduce animations
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {systemReduced
              ? 'Your device already asks for reduced motion, so animations stay off.'
              : 'Counting numbers, growing bars and sliding panels become simple fades.'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled || systemReduced}
          aria-labelledby="reduce-animations-label"
          disabled={systemReduced}
          onClick={() => setEnabled(!enabled)}
          className="rounded-full focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-tint disabled:opacity-60"
        >
          <Toggle on={enabled || systemReduced} />
        </button>
      </div>
    </section>
  )
}

export default ReduceAnimationsSwitch
