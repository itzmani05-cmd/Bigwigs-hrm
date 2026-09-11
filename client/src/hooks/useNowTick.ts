import { useEffect, useState } from 'react'

/** Forces a periodic re-render so live-elapsed-time displays stay fresh. */
export function useNowTick(intervalMs = 30_000) {
  const [, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((tick) => tick + 1), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
}
