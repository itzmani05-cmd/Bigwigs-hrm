export function formatMinutes(totalMinutes: number): string {
  const minutes = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60
  return `${String(hours).padStart(2, '0')}h ${String(remaining).padStart(2, '0')}m`
}

export function minutesSince(iso: string): number {
  return (Date.now() - new Date(iso).getTime()) / 60_000
}

/** "8h 22m", "45m", "124h 52m": hours and minutes without zero padding. */
export function formatHm(totalMinutes: number): string {
  const minutes = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60
  return hours === 0 ? `${remaining}m` : `${hours}h ${remaining}m`
}
