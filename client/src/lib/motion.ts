/**
 * Shared motion tokens. Every animation in the app takes its timing from here, so the whole
 * layer stays quick and calm and can be tuned in one place.
 *
 * Library split (so the two never fight over the same element):
 *   Motion (motion/react) -> enter/exit, layout changes, tabs, modals, lists, hover/press
 *   GSAP                  -> number count-up, bar/ring/progress growth, reveals, timelines
 */

export const duration = {
  /** Menus, tooltips, hover. */
  fast: 0.15,
  /** Route changes, small enters. */
  base: 0.25,
  /** Reveals, larger panels. */
  slow: 0.4,
  /** Number count-up. */
  count: 0.9,
  /** A count-up between two live values (data refresh). */
  countUpdate: 0.5,
  /** Bars, rings and progress growing. */
  grow: 0.7,
  /** Bar-chart columns. */
  growBar: 0.6,
} as const

export const ease = {
  /** Motion: cubic-bezier(0.22, 1, 0.36, 1). */
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  /** GSAP. */
  gsapOut: 'power3.out',
  gsapBack: 'back.out(1.7)',
} as const

/** Fade-up distance in px. */
export const distance = 8
/** Route change rise, in px. */
export const routeDistance = 6

export const stagger = 0.04
/** Past this many items the stagger is dropped: a long cascade feels slow, not calm. */
export const MAX_STAGGER_ITEMS = 10

/** Delay for item `index` of `count`; none at all for long lists. */
export const staggerDelay = (index: number, count: number, step: number = stagger) =>
  count > MAX_STAGGER_ITEMS ? 0 : index * step

/** Shared-layout pill (tabs, segmented controls). */
export const spring = { type: 'spring', stiffness: 500, damping: 40 } as const

/** Motion variants. */
export const fadeUp = {
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
  exit: { opacity: 0, transition: { duration: duration.fast } },
}

export const fadeOnly = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: duration.fast } },
  exit: { opacity: 0, transition: { duration: duration.fast } },
}

/** Dropdowns, popovers, the notification panel: scale 0.98 -> 1 from the trigger, quick out. */
export const popIn = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1, transition: { duration: duration.fast, ease: ease.out } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.1 } },
}

/** A list row coming in and collapsing out; the rows around it close the gap via `layout`. */
export const listItem = {
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } },
  exit: { opacity: 0, height: 0, transition: { duration: duration.base, ease: ease.out } },
}

/** Opacity-only version used when the person asked for reduced motion (<= 0.15s). */
export const reducedFade = { duration: duration.fast }
