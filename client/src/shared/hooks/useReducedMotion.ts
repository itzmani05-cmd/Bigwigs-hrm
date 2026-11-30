import { useSyncExternalStore } from 'react'

/**
 * One answer to "should this animate?" for the whole app: the operating system's
 * prefers-reduced-motion setting.
 *
 * Also mirrored to <html data-motion="reduce|full"> so plain-CSS animations can follow it.
 */
const query =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null

const listeners = new Set<() => void>()

/** True when the system asks for reduced motion. */
export const getReducedMotion = () => Boolean(query?.matches)

const sync = () => {
  if (typeof document !== 'undefined') document.documentElement.dataset.motion = getReducedMotion() ? 'reduce' : 'full'
  listeners.forEach((listener) => listener())
}

query?.addEventListener?.('change', sync)
if (typeof document !== 'undefined') sync()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** True when animation should be skipped. */
export const useReducedMotion = () => useSyncExternalStore(subscribe, getReducedMotion, () => false)

/** Everything a real browser needs to animate: matchMedia and IntersectionObserver (jsdom has neither). */
export const canAnimate = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  typeof IntersectionObserver !== 'undefined' &&
  !getReducedMotion()
