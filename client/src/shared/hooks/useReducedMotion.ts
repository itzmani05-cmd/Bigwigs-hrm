import { useSyncExternalStore } from 'react'

/**
 * One answer to "should this animate?" for the whole app: the operating system's
 * prefers-reduced-motion setting OR the "Reduce animations" switch (account menu / Settings).
 * The switch can only turn motion off, never force it on over the system setting.
 *
 * Also mirrored to <html data-motion="reduce|full"> so plain-CSS animations can follow it.
 */
const STORAGE_KEY = 'hrm-reduce-motion'

const query =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null

const readPreference = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

let userPreference = readPreference()
const listeners = new Set<() => void>()

/** Reduced when the system asks for it or the person switched animations off. */
export const getReducedMotion = () => userPreference || Boolean(query?.matches)

const sync = () => {
  if (typeof document !== 'undefined') document.documentElement.dataset.motion = getReducedMotion() ? 'reduce' : 'full'
  listeners.forEach((listener) => listener())
}

query?.addEventListener?.('change', sync)
if (typeof document !== 'undefined') sync()

/** Turns the "Reduce animations" switch on or off. */
const setReduceAnimations = (on: boolean) => {
  userPreference = on
  try {
    if (on) localStorage.setItem(STORAGE_KEY, '1')
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Private windows can refuse storage; the switch still works for this visit.
  }
  sync()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** True when animation should be skipped (system setting or the in-app switch). */
export const useReducedMotion = () => useSyncExternalStore(subscribe, getReducedMotion, () => false)

/** The in-app switch itself, for the settings control. */
export const useReduceAnimationsSetting = () => {
  const enabled = useSyncExternalStore(
    subscribe,
    () => userPreference,
    () => false,
  )
  const systemReduced = useSyncExternalStore(
    subscribe,
    () => Boolean(query?.matches),
    () => false,
  )
  return { enabled, systemReduced, setEnabled: setReduceAnimations }
}

/** Everything a real browser needs to animate: matchMedia and IntersectionObserver (jsdom has neither). */
export const canAnimate = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  typeof IntersectionObserver !== 'undefined' &&
  !getReducedMotion()
