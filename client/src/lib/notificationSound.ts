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

export const isSoundEnabled = () => enabled

export const setSoundEnabled = (value: boolean) => {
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

/** A short two-note chime made in the browser, so there is no audio file to ship. */
export const playNotificationSound = () => {
  if (!enabled || typeof window === 'undefined') return
  try {
    const AudioCtor = window.AudioContext
    if (!AudioCtor) return
    context ??= new AudioCtor()
    const ctx = context
    // Browsers keep audio suspended until the person has interacted with the page.
    if (ctx.state === 'suspended') void ctx.resume().catch(() => undefined)
    const start = ctx.currentTime
    ;[880, 1174.66].forEach((frequency, index) => {
      const oscillator = ctx.createOscillator()
      const gain = ctx.createGain()
      const at = start + index * 0.13
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      gain.gain.setValueAtTime(0.0001, at)
      gain.gain.exponentialRampToValueAtTime(0.15, at + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.25)
      oscillator.connect(gain).connect(ctx.destination)
      oscillator.start(at)
      oscillator.stop(at + 0.26)
    })
  } catch {
    // audio is a nicety; never break notifications over it
  }
}
