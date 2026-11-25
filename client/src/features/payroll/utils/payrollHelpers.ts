import { useEffect, useState } from 'react'

export const PAGE_SIZE = 10

export const useDebounced = <T,>(value: T, delay = 300) => {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export const pageRange = (page: number, limit: number, total: number) => ({
  rangeStart: total === 0 ? 0 : (page - 1) * limit + 1,
  rangeEnd: Math.min(page * limit, total),
  totalPages: Math.max(1, Math.ceil(total / limit)),
})

/** Parses a money/percentage text box; '' stays undefined. */
export const parseAmount = (text: string): number | undefined => {
  const clean = text.replace(/,/g, '').trim()
  if (clean === '') return undefined
  const value = Number(clean)
  return Number.isFinite(value) && value >= 0 ? value : Number.NaN
}
