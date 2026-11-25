/**
 * GSAP is loaded on first use, never in the main bundle. Components call `loadGsap()` from an
 * effect; the promise is shared.
 */
import type { gsap as Gsap } from 'gsap'

type GsapModule = { gsap: typeof Gsap }

let gsapPromise: Promise<GsapModule> | null = null

export const loadGsap = (): Promise<GsapModule> => {
  gsapPromise ??= import('gsap').then((mod) => ({ gsap: mod.gsap ?? (mod.default as typeof Gsap) }))
  return gsapPromise
}
