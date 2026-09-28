import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'bigwigs-theme'
const listeners = new Set<() => void>()

const readStored = (): Theme | null => {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

const systemTheme = (): Theme =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

let current: Theme = readStored() ?? systemTheme()

/** Paints the theme on <html>; index.css swaps every color token on data-theme="dark". */
export const applyTheme = (theme: Theme = current) => {
  current = theme
  document.documentElement.dataset.theme = theme
  listeners.forEach((listener) => listener())
}

export const setTheme = (theme: Theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage blocked (private mode etc.) — the theme still applies for this visit.
  }
  applyTheme(theme)
}

export const useTheme = () => {
  const theme = useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => current,
  )
  return { theme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}
