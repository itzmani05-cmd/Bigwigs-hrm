import { useEffect, type RefObject } from 'react'

/**
 * Scroll-in effect: an element that starts below the fold fades and rises into
 * place the first time it is scrolled into view. Elements already visible on
 * load are left alone (the page transition handles those), as is anything
 * outside the app's scrolling <main> (modals, drawers, menus), and anyone who
 * prefers reduced motion.
 *
 * Built on IntersectionObserver + the Web Animations API so no animation
 * library has to ship in the main bundle (Card uses this on nearly every page).
 */
export const useScrollReveal = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const el = ref.current
    // No matchMedia / IntersectionObserver / Web Animations (tests/jsdom) means no real scrolling either: skip.
    if (
      !el ||
      typeof window.matchMedia !== 'function' ||
      typeof IntersectionObserver === 'undefined' ||
      typeof el.animate !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const scroller = el.closest('main')
    if (!scroller) return
    // Compare against the scroller, not the window: <main> is what scrolls.
    if (el.getBoundingClientRect().top < scroller.getBoundingClientRect().bottom) return

    // Held paused at its first frame (hidden, shifted down) until scrolled into view.
    const animation = el.animate(
      [
        { opacity: 0, transform: 'translateY(28px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 600, easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)', fill: 'both' },
    )
    animation.pause()
    animation.onfinish = () => animation.cancel()

    // Fires once the element's top is 48px inside the bottom edge of <main>.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animation.play()
          observer.disconnect()
        }
      },
      { root: scroller, rootMargin: '0px 0px -48px 0px' },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      animation.cancel()
    }
  }, [ref])
}
