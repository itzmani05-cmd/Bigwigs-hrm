import { useEffect, useRef, useState, type ReactNode } from 'react'
import { canAnimate } from '@/shared/hooks/useReducedMotion'
import { loadGsap } from '@/shared/utils/gsapLoader'
import { ease } from '@/shared/utils/motion'

const RING_LENGTH = 2 * Math.PI * 30
const CHECK_LENGTH = 34

/**
 * "You're all set" / "Account created": a check circle scales in (back.out), its ring draws,
 * the text fades up, and the action appears last. One GSAP timeline, about 1.1s, played once;
 * no loops. Reduced motion (or no IntersectionObserver): everything is simply there.
 */
const SuccessCheck = ({
  title,
  subtitle,
  children,
  compact = false,
}: {
  title: string
  subtitle?: string
  children?: ReactNode
  compact?: boolean
}) => {
  const root = useRef<HTMLDivElement>(null)
  const [armed] = useState(() => canAnimate())

  useEffect(() => {
    const el = root.current
    if (!armed || !el) return
    let ctx: { revert: () => void } | undefined
    let cancelled = false
    void loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        ctx = gsap.context(() => {
          const timeline = gsap.timeline({ defaults: { ease: ease.gsapOut } })
          timeline
            .to('[data-sc=disc]', { scale: 1, duration: 0.4, ease: ease.gsapBack })
            .to('[data-sc=ring]', { strokeDashoffset: 0, duration: 0.45 }, 0.1)
            .to('[data-sc=check]', { strokeDashoffset: 0, duration: 0.3 }, 0.35)
            .to('[data-sc=text]', { opacity: 1, y: 0, duration: 0.3 }, 0.6)
            .to('[data-sc=action]', { opacity: 1, duration: 0.2 }, 0.9)
        }, el)
      })
      .catch(() => {
        el.querySelectorAll<HTMLElement | SVGElement>('[data-sc]').forEach((node) => node.removeAttribute('style'))
      })
    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [armed])

  const hidden = (style: Record<string, string | number>) => (armed ? style : undefined)

  return (
    <div ref={root} role="status" className="flex flex-col items-center text-center">
      <svg
        width={compact ? 72 : 88}
        height={compact ? 72 : 88}
        viewBox="0 0 72 72"
        aria-hidden="true"
        className="overflow-visible"
      >
        <circle
          data-sc="disc"
          cx="36"
          cy="36"
          r="26"
          fill="var(--success-bg)"
          style={hidden({ transform: 'scale(0)', transformOrigin: '36px 36px' }) as React.CSSProperties}
        />
        <circle
          data-sc="ring"
          cx="36"
          cy="36"
          r="30"
          fill="none"
          stroke="var(--success-dot)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={armed ? RING_LENGTH : 0}
          transform="rotate(-90 36 36)"
        />
        <path
          data-sc="check"
          d="M25 37 l8 8 l14 -16"
          fill="none"
          stroke="var(--success-fg)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={CHECK_LENGTH}
          strokeDashoffset={armed ? CHECK_LENGTH : 0}
        />
      </svg>
      <div
        data-sc="text"
        className="mt-4"
        style={hidden({ opacity: 0, transform: 'translateY(8px)' }) as React.CSSProperties}
      >
        <h2 className="text-xl font-semibold tracking-tight text-on-surface">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-on-surface-variant">{subtitle}</p>}
      </div>
      {children && (
        <div data-sc="action" className="mt-5" style={hidden({ opacity: 0 }) as React.CSSProperties}>
          {children}
        </div>
      )}
    </div>
  )
}

export default SuccessCheck
