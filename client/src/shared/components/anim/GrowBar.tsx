import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { canAnimate } from '@/shared/hooks/useReducedMotion'
import { loadGsap } from '@/shared/utils/gsapLoader'
import { duration, ease } from '@/shared/utils/motion'

/** Calls `onVisible` once, the first time at least `threshold` of the element is on screen. */
const onceVisible = (el: Element, onVisible: () => void, threshold = 0.2) => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect()
        onVisible()
      }
    },
    { root: el.closest('main'), threshold },
  )
  observer.observe(el)
  return () => observer.disconnect()
}

interface GrowBarProps extends HTMLAttributes<HTMLDivElement> {
  /** `x`: grows left to right (progress bars). `y`: grows up from the bottom (columns). */
  axis?: 'x' | 'y'
  /** Seconds to wait before growing: stagger bars (index * 0.05) or stacked segments. */
  delay?: number
  duration?: number
}

/**
 * A bar that grows into place when it scrolls into view. Give it the width/height it should end
 * at, exactly as you would a plain <div>; the growth is a transform (scaleX / scaleY from the
 * bar's own edge), so layout never moves and nothing is animated that causes reflow. will-change is
 * only set while it runs. With reduced motion (or no IntersectionObserver) it is simply drawn.
 */
export const GrowBar = ({
  axis = 'x',
  delay = 0,
  duration: seconds = duration.grow,
  style,
  className,
  children,
  ...rest
}: GrowBarProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const [armed] = useState(() => canAnimate())

  useEffect(() => {
    const el = ref.current
    if (!armed || !el) return
    let ctx: { revert: () => void } | undefined
    let cancelled = false
    const grow = async () => {
      try {
        const { gsap } = await loadGsap()
        if (cancelled) return
        ctx = gsap.context(() => {
          gsap.to(el, {
            [axis === 'x' ? 'scaleX' : 'scaleY']: 1,
            duration: seconds,
            delay,
            ease: ease.gsapOut,
            onStart: () => {
              el.style.willChange = 'transform'
            },
            onComplete: () => {
              el.style.willChange = ''
              el.style.transform = ''
              el.style.transition = ''
            },
          })
        })
      } catch {
        el.style.transform = ''
        el.style.transition = ''
      }
    }
    const stop = onceVisible(el, () => void grow())
    return () => {
      cancelled = true
      stop()
      ctx?.revert()
      // A re-run (StrictMode) starts again from the collapsed state.
      el.style.transform = axis === 'x' ? 'scaleX(0)' : 'scaleY(0)'
    }
  }, [armed, axis, delay, seconds])

  const start: CSSProperties = armed
    ? axis === 'x'
      ? { transform: 'scaleX(0)', transformOrigin: 'left center', transition: 'none' }
      : { transform: 'scaleY(0)', transformOrigin: 'center bottom', transition: 'none' }
    : {}
  return (
    <div ref={ref} className={className} style={{ ...style, ...start }} {...rest}>
      {children}
    </div>
  )
}

interface GrowRingProps {
  size: number
  stroke: number
  /** 0 to 1: how much of the ring is filled. */
  fraction: number
  color: string
  trackColor: string
  /** Centre content (the number inside the ring). */
  children?: ReactNode
  className?: string
}

/** A donut that draws itself from 0 to `fraction` when it scrolls into view (GSAP tweens the dash length). */
export const GrowRing = ({ size, stroke, fraction, color, trackColor, children, className = '' }: GrowRingProps) => {
  const circle = useRef<SVGCircleElement>(null)
  const root = useRef<HTMLSpanElement>(null)
  const [armed] = useState(() => canAnimate())
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const dash = (value: number) => `${circumference * value} ${circumference}`

  useEffect(() => {
    const el = circle.current
    const host = root.current
    if (!armed || !el || !host) return
    let ctx: { revert: () => void } | undefined
    let cancelled = false
    const draw = async () => {
      try {
        const { gsap } = await loadGsap()
        if (cancelled) return
        ctx = gsap.context(() => {
          const progress = { v: 0 }
          gsap.to(progress, {
            v: fraction,
            duration: duration.grow,
            ease: ease.gsapOut,
            onUpdate: () => el.setAttribute('stroke-dasharray', dash(progress.v)),
            onComplete: () => el.setAttribute('stroke-dasharray', dash(fraction)),
          })
        })
      } catch {
        el.setAttribute('stroke-dasharray', dash(fraction))
      }
    }
    const stop = onceVisible(host, () => void draw(), 0.3)
    return () => {
      cancelled = true
      stop()
      ctx?.revert()
      el.setAttribute('stroke-dasharray', dash(0))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [armed, fraction, circumference])

  return (
    <span
      ref={root}
      className={`relative flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={stroke} />
        <circle
          ref={circle}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={dash(armed ? 0 : fraction)}
        />
      </svg>
      {children}
    </span>
  )
}
