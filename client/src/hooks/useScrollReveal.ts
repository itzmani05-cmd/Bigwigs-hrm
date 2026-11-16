import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, type RefObject } from 'react'

let registered = false

/**
 * Scroll-in effect: an element that starts below the fold fades and rises into
 * place the first time it is scrolled into view. Elements already visible on
 * load are left alone (the page transition handles those), as is anything
 * outside the app's scrolling <main> (modals, drawers, menus), and anyone who
 * prefers reduced motion.
 */
export const useScrollReveal = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const el = ref.current
    // No matchMedia (tests/jsdom) means no real scrolling either: skip, and never load the plugin there.
    if (!el || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger)
      registered = true
    }
    const scroller = el.closest('main')
    if (!scroller) return
    // Compare against the scroller, not the window: <main> is what scrolls.
    if (el.getBoundingClientRect().top < scroller.getBoundingClientRect().bottom) return

    const tween = gsap.from(el, {
      opacity: 0,
      y: 28,
      duration: 0.6,
      ease: 'power3.out',
      paused: true,
    })
    const trigger = ScrollTrigger.create({
      trigger: el,
      scroller,
      start: 'top bottom-=48',
      once: true,
      onEnter: () => {
        tween.play()
      },
    })
    return () => {
      trigger.kill()
      tween.kill()
      gsap.set(el, { clearProps: 'opacity,transform' })
    }
  }, [ref])
}
