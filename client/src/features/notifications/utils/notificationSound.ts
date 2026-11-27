import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'bigwigs-notification-sound'

const listeners = new Set<() => void>()

/** On unless the person turned it off. Storage can be blocked, so fall back to on. */
const read = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

let enabled = read()

const isSoundEnabled = () => enabled

const setSoundEnabled = (value: boolean) => {
  enabled = value
  try {
    localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off')
  } catch {
    // preference just won't survive a reload
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  // Another tab changed the setting.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return
    enabled = read()
    listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export const useNotificationSound = () => {
  const on = useSyncExternalStore(subscribe, isSoundEnabled, () => true)
  return [on, setSoundEnabled] as const
}

let context: AudioContext | null = null

const getContext = () => {
  if (typeof window === 'undefined' || !window.AudioContext) return null
  context ??= new window.AudioContext()
  return context
}

/**
 * Browsers keep audio suspended until the person interacts with the page, and a
 * context first created when a notification arrives (no gesture) can stay
 * silent. Create and resume it on the first click/key press instead.
 */
if (typeof window !== 'undefined') {
  const unlock = () => {
    try {
      void getContext()
        ?.resume()
        .catch(() => undefined)
    } catch {
      // audio is a nicety
    }
    if (context?.state === 'running') {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }
  window.addEventListener('pointerdown', unlock)
  window.addEventListener('keydown', unlock)
}

const chime = (ctx: AudioContext) => {
  const start = ctx.currentTime + 0.02
  ;[880, 1174.66].forEach((frequency, index) => {
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    const at = start + index * 0.16
    oscillator.type = 'triangle'
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(0.6, at + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.4)
    oscillator.connect(gain).connect(ctx.destination)
    oscillator.start(at)
    oscillator.stop(at + 0.42)
  })
}

/** A short two-note chime made in the browser, so there is no audio file to ship. */
export const playNotificationSound = () => {
  if (!enabled) return
  try {
    const ctx = getContext()
    if (!ctx) return
    // Schedule only once the clock is running, otherwise currentTime is frozen and the notes are lost.
    if (ctx.state === 'running') chime(ctx)
    else
      void ctx
        .resume()
        .then(() => chime(ctx))
        .catch(() => undefined)
  } catch {
    // audio is a nicety; never break notifications over it
  }
}
