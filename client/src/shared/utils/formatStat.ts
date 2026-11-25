export type StatFormat = 'number' | 'percent' | 'currency' | 'duration' | 'decimal'

/** Minutes -> "7h 30m". */
export const formatDuration = (minutes: number) => {
  const total = Math.max(0, Math.round(minutes))
  const hours = Math.floor(total / 60)
  const rest = total % 60
  if (hours === 0) return `${rest}m`
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`
}

/** The finished value, exactly as it is shown at rest: Indian grouping, 2-decimal currency, "124h 52m", "85.5%". */
export const formatFinal = (value: number, format: StatFormat = 'number', decimals = 1) => {
  switch (format) {
    case 'percent':
      return `${value.toLocaleString('en-IN', { maximumFractionDigits: 1 })}%`
    case 'currency':
      return `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
    case 'duration':
      return formatDuration(value)
    case 'decimal':
      return value.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    default:
      return value.toLocaleString('en-IN')
  }
}

/**
 * The same value mid-animation. It matches the final format (grouping, symbol, units) but keeps
 * currency to whole rupees until the count lands, so the digits don't flicker through paise.
 */
export const formatTween = (value: number, format: StatFormat = 'number', decimals = 1) => {
  switch (format) {
    case 'currency':
      return `₹${Math.round(value).toLocaleString('en-IN')}`
    case 'duration':
      return formatDuration(Math.round(value))
    case 'percent':
      return `${(Math.round(value * 10) / 10).toLocaleString('en-IN', { maximumFractionDigits: 1 })}%`
    case 'decimal':
      return value.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    default:
      return Math.round(value).toLocaleString('en-IN')
  }
}
