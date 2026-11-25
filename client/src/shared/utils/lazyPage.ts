import { lazy, type ComponentType } from 'react'

const RELOAD_FLAG = 'bigwigs-chunk-reload'

/**
 * React.lazy for route pages and heavy tabs or modals. After a deploy the old hashed chunk files are
 * gone, so a tab left open from before fails to load the next page it visits —
 * reload once to pick up the new build instead of leaving the user stuck.
 */
// `any` props: React.lazy itself requires it, and it keeps each component's real props.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const lazyPage = <T extends ComponentType<any>>(load: () => Promise<{ default: T }>) =>
  lazy(async () => {
    try {
      const module = await load()
      try {
        sessionStorage.removeItem(RELOAD_FLAG)
      } catch {
        // storage unavailable — nothing to clear
      }
      return module
    } catch (error) {
      let alreadyReloaded = false
      try {
        alreadyReloaded = sessionStorage.getItem(RELOAD_FLAG) === '1'
        if (!alreadyReloaded) sessionStorage.setItem(RELOAD_FLAG, '1')
      } catch {
        alreadyReloaded = true
      }
      if (!alreadyReloaded) {
        window.location.reload()
        // Never resolves; the page is reloading.
        return new Promise<{ default: T }>(() => {})
      }
      throw error
    }
  })
