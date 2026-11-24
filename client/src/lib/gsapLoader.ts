/**
 * GSAP is loaded on first use, never in the main bundle. Components call `loadGsap()` from an
 * effect; the promise is shared, and ScrollTrigger is only fetched by the (few) callers that ask
 * for it.
 */
import type { gsap as Gsap } from 'gsap'

type GsapModule = { gsap: typeof Gsap }

let gsapPromise: Promise<GsapModule> | null = null

export const loadGsap = (): Promise<GsapModule> => {
  gsapPromise ??= import('gsap').then((mod) => ({ gsap: mod.gsap ?? (mod.default as typeof Gsap) }))
  return gsapPromise
}

let scrollTriggerPromise: Promise<GsapModule & { ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger }> | null = null

/** GSAP plus ScrollTrigger, with the plugin registered exactly once. */
export const loadScrollTrigger = () => {
  scrollTriggerPromise ??= Promise.all([loadGsap(), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger)
    return { gsap, ScrollTrigger }
  })
  return scrollTriggerPromise
}

/** The app's scrolling container: <main> inside the shell, or the window elsewhere (login, modals). */
export const scrollerFor = (el: Element): Element | null => el.closest('main')
