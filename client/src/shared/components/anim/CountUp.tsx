import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { canAnimate } from '@/shared/hooks/useReducedMotion'
import { formatFinal, formatTween, type StatFormat } from '@/shared/utils/formatStat'
import { loadGsap } from '@/shared/utils/gsapLoader'
import { duration, ease } from '@/shared/utils/motion'

interface CountUpProps {
  value: number
  format?: StatFormat
  /** Decimal places for format="decimal". */
  decimals?: number
  className?: string
}

/**
 * A number that counts up from 0 to its value when it first becomes at least half visible, and
 * from the old value to the new one (with a brief green/red tint) when live data changes.
 *
 * - Formatting during the count matches the final format (Indian grouping, "₹", "124h 52m", "85.5%").
 * - tabular-nums keeps the width steady. The real number sits in an sr-only span and the
 *   animating text is aria-hidden, so screen readers read the final value once.
 * - Reduced motion (system or the in-app switch), or no IntersectionObserver (tests): the final
 *   value is rendered at once, as plain text.
 * - GSAP is imported on first use; the tween is reverted on unmount.
 */
const CountUp = ({ value, format = 'number', decimals = 1, className = '' }: CountUpProps) => {
  const final = formatFinal(value, format, decimals)
  const [animating, setAnimating] = useState(() => canAnimate())
  const [flash, setFlash] = useState<'up' | 'down' | null>(null)
  const rootRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  /** The number currently on screen: where the next count starts from. */
  const shown = useRef(0)
  const started = useRef(false)
  const lastTarget = useRef(value)

  // The first paint of the animating span shows the starting number, never an empty box.
  useLayoutEffect(() => {
    if (animating && textRef.current && !started.current)
      textRef.current.textContent = formatTween(shown.current, format, decimals)
  }, [animating, format, decimals])

  useEffect(() => {
    if (!canAnimate()) {
      shown.current = value
      lastTarget.current = value
      setAnimating(false)
      return
    }
    const root = rootRef.current
    const isUpdate = started.current
    if (isUpdate && lastTarget.current === value) return
    const from = isUpdate ? shown.current : 0
    const direction = value >= from ? 'up' : 'down'
    lastTarget.current = value

    let revert: (() => void) | undefined
    let observer: IntersectionObserver | undefined
    let flashTimer: number | undefined
    let cancelled = false

    const run = async () => {
      try {
        const { gsap } = await loadGsap()
        if (cancelled) return
        started.current = true
        setAnimating(true)
        if (isUpdate) {
          setFlash(direction)
          flashTimer = window.setTimeout(() => setFlash(null), 900)
        }
        const ctx = gsap.context(() => {
          const counter = { v: from }
          gsap.to(counter, {
            v: value,
            duration: isUpdate ? duration.countUpdate : duration.count,
            ease: ease.gsapOut,
            onUpdate: () => {
              shown.current = counter.v
              if (textRef.current) textRef.current.textContent = formatTween(counter.v, format, decimals)
            },
            onComplete: () => {
              shown.current = value
              setAnimating(false)
            },
          })
        })
        revert = () => ctx.revert()
      } catch {
        // GSAP failed to load: just show the number.
        shown.current = value
        setAnimating(false)
      }
    }

    if (isUpdate || !root) {
      void run()
    } else {
      // First time: wait until at least half of it is on screen (inside the app's scrolling <main>).
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect()
            void run()
          }
        },
        { root: root.closest('main'), threshold: 0.5 },
      )
      observer.observe(root)
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      revert?.()
      if (flashTimer) window.clearTimeout(flashTimer)
    }
  }, [value, format, decimals])

  const flashClass = flash === 'up' ? 'count-flash-up' : flash === 'down' ? 'count-flash-down' : ''

  if (!animating) {
    return (
      <span ref={rootRef} className={`tabular-nums ${flashClass} ${className}`}>
        {final}
      </span>
    )
  }
  return (
    <span ref={rootRef} className={`tabular-nums ${flashClass} ${className}`}>
      <span className="sr-only">{final}</span>
      <span ref={textRef} aria-hidden="true" />
    </span>
  )
}

export default CountUp
