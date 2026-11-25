import { useEffect, useLayoutEffect, type RefObject } from 'react'
import { canAnimate } from '@/shared/hooks/useReducedMotion'
import { loadGsap } from '@/shared/utils/gsapLoader'
import { ease } from '@/shared/utils/motion'

/**
 * Payroll stepper: the completed steps fill in one after another (0.12s apart) the first time the
 * card scrolls into view. Mark the parts that should fill with data-fill="dot" (a finished step's
 * circle) or data-fill="line" (a finished connector). They start dimmed before paint, so nothing
 * flashes; with reduced motion nothing is touched. One GSAP timeline, reverted on unmount.
 */
export const useStepperFill = (ref: RefObject<HTMLElement | null>) => {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !canAnimate()) return
    root.querySelectorAll<HTMLElement>('[data-fill]').forEach((node) => {
      node.style.opacity = '0'
      node.style.transform = node.dataset.fill === 'dot' ? 'scale(0.6)' : 'scaleX(0)'
      node.style.transformOrigin = node.dataset.fill === 'dot' ? 'center' : 'left center'
    })
  }, [ref])

  useEffect(() => {
    const root = ref.current
    if (!root || !canAnimate()) return
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-fill]'))
    if (nodes.length === 0) return
    const reset = () => nodes.forEach((node) => node.removeAttribute('style'))
    let cancelled = false
    let ctx: { revert: () => void } | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        void loadGsap()
          .then(({ gsap }) => {
            if (cancelled) return
            ctx = gsap.context(() => {
              const timeline = gsap.timeline({ defaults: { ease: ease.gsapOut }, onComplete: reset })
              nodes.forEach((node, index) => {
                timeline.to(node, { opacity: 1, scale: 1, scaleX: 1, duration: 0.25 }, index * 0.12)
              })
            })
          })
          .catch(reset)
      },
      { root: root.closest('main'), threshold: 0.3 },
    )
    observer.observe(root)
    return () => {
      cancelled = true
      observer.disconnect()
      ctx?.revert()
      reset()
    }
  }, [ref])
}
