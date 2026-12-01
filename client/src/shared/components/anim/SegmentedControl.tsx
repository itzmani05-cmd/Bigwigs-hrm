import { m } from 'motion/react'
import { useId, type ReactNode } from 'react'
import { spring } from '@/shared/utils/motion'

interface SegmentOption<T extends string> {
  id: T
  label: ReactNode
  /** A small count after the label. */
  count?: number
  /** Highlights the count (e.g. requests waiting). */
  accentCount?: boolean
}

interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentOption<T>>
  value: T
  onChange: (id: T) => void
  ariaLabel: string
  /** Shape of the track and the pill. */
  shape?: 'pill' | 'rounded'
  /** Use `group` (toggle buttons) instead of `tablist` when the options filter a list rather than switch views. */
  role?: 'tablist' | 'group'
  className?: string
  size?: 'sm' | 'md'
}

/**
 * The app's segmented control: a track with a white pill that slides to the chosen option
 * (Motion shared layout, spring stiffness 500 / damping 40). Reduced motion: the pill just
 * appears under the new option.
 */
const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  shape = 'pill',
  role = 'tablist',
  className = '',
  size = 'md',
}: SegmentedControlProps<T>) => {
  const layoutId = `segment-${useId()}`
  const radius = shape === 'pill' ? 'rounded-full' : 'rounded-[10px]'
  const padding = size === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-2 text-sm'
  return (
    <div
      role={role}
      aria-label={ariaLabel}
      className={`ui-tabs flex max-w-full gap-1 overflow-x-auto bg-page p-1 ${shape === 'pill' ? 'rounded-full' : 'rounded-[14px]'} ${className}`}
    >
      {options.map((option) => {
        const active = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            role={role === 'tablist' ? 'tab' : undefined}
            aria-selected={role === 'tablist' ? active : undefined}
            aria-pressed={role === 'group' ? active : undefined}
            onClick={() => onChange(option.id)}
            className={`ui-tab relative flex shrink-0 items-center gap-1.5 whitespace-nowrap ${radius} ${padding} font-semibold transition-colors duration-150 ${
              active ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {active && (
              <m.span
                layoutId={layoutId}
                transition={spring}
                className={`ui-tab-pill absolute inset-0 ${radius} bg-surface-container-lowest shadow-sm`}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              {option.label}
              {option.count !== undefined && (
                <span
                  className={`ui-tab-count rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${
                    option.accentCount && option.count > 0
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {option.count}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default SegmentedControl
