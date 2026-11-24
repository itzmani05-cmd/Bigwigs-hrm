import { useEffect, useLayoutEffect, useRef, type ElementType, type HTMLAttributes } from 'react'
import { canAnimate } from '../../hooks/useReducedMotion'
import { loadGsap } from '../../lib/gsapLoader'
import { distance, duration, ease, staggerDelay } from '../../lib/motion'

/** Is any part of `el` already above the "top 85%" line of its scroller? Then it is "above the fold": leave it alone. */
const startsInView = (el: Element) => {
  const scroller = el.closest('main')
  const bottom = scroller ? scroller.getBoundingClientRect().bottom : window.innerHeight
  const top = scroller ? scroller.getBoundingClientRect().top : 0
  return el.getBoundingClientRect().top < top + (bottom - top) * 0.85
}

const hide = (el: HTMLElement) => {
  el.style.opacity = '0'
  el.style.transform = `translateY(${distance}px)`
}
const clear = (el: HTMLElement) => {
  el.style.opacity = ''
  el.style.transform = ''
  el.style.willChange = ''
}

/**
 * Fades the targets up (opacity 0 -> 1, y 8 -> 0, 0.4s) the first time they come into view, once.
 * Targets already on screen when the page loads are never hidden. Elements that arrive together
 * (a grid scrolling in) are staggered 0.04s apart, and not at all past ten of them.
 * GSAP is loaded on first use.
 */
const useRevealOnScroll = (container: React.RefObject<HTMLElement | null>, mode: 'self' | 'children', delay: number) => {
  // Hidden before paint, so a below-the-fold block never flashes visible first.
  useLayoutEffect(() => {
    const root = container.current
    if (!root || !canAnimate()) return
    const targets = mode === 'self' ? [root] : (Array.from(root.children) as HTMLElement[])
    for (const el of targets) if (!startsInView(el)) hide(el)
  }, [container, mode])

  useEffect(() => {
    const root = container.current
    if (!root || !canAnimate()) return
    const targets = (mode === 'self' ? [root] : Array.from(root.children)) as HTMLElement[]
    const hidden = targets.filter((el) => el.style.opacity === '0')
    if (hidden.length === 0) return

    let cancelled = false
    const contexts: Array<{ revert: () => void }> = []
    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement)
        if (arriving.length === 0) return
        arriving.forEach((el) => observer.unobserve(el))
        void loadGsap()
          .then(({ gsap }) => {
            if (cancelled) return
            arriving.forEach((el, index) => {
              const ctx = gsap.context(() => {
                gsap.to(el, {
                  opacity: 1,
                  y: 0,
                  duration: duration.slow,
                  delay: delay + staggerDelay(index, arriving.length),
                  ease: ease.gsapOut,
                  onStart: () => {
                    el.style.willChange = 'opacity, transform'
                  },
                  onComplete: () => clear(el),
                })
              })
              contexts.push(ctx)
            })
          })
          .catch(() => arriving.forEach(clear))
      },
      // "top 85%": fire once the element's top is inside the lower 15% of the scroller.
      { root: root.closest('main'), rootMargin: '0px 0px -15% 0px' },
    )
    hidden.forEach((el) => observer.observe(el))

    return () => {
      cancelled = true
      observer.disconnect()
      contexts.forEach((ctx) => ctx.revert())
      // Never leave anything hidden behind (route change, unmount, StrictMode re-run).
      targets.forEach(clear)
    }
  }, [container, mode, delay])
}

type RevealProps<T extends ElementType> = { as?: T; delay?: number } & Omit<HTMLAttributes<HTMLElement>, 'as'>

/** Wraps one block (a card, a section) so it fades up when it scrolls into view. */
export const Reveal = <T extends ElementType = 'div'>({ as, delay = 0, children, ...rest }: RevealProps<T>) => {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)
  useRevealOnScroll(ref, 'self', delay)
  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  )
}

/** Wraps a grid or list: its direct children reveal in batches as they scroll in, staggered 0.04s. */
export const RevealGroup = <T extends ElementType = 'div'>({ as, delay = 0, children, ...rest }: RevealProps<T>) => {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)
  useRevealOnScroll(ref, 'children', delay)
  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  )
}

export default Reveal
