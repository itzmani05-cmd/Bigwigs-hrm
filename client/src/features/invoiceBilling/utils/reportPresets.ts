import type { GroupBy } from '@/features/invoiceBilling/api/billing'

export const GROUP_BY_OPTIONS: { value: GroupBy; label: string }[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'quarter', label: 'Quarter' },
]

export const EXPORTS = [
  { value: 'clients', label: 'Revenue by client' },
  { value: 'projects', label: 'Revenue by project' },
  { value: 'trend', label: 'Revenue trend' },
  { value: 'aging', label: 'Receivables aging' },
] as const

export const PRESETS = ['This Month', 'Last Month', 'This Quarter', 'This Year', 'Custom'] as const

export type Preset = (typeof PRESETS)[number]

export const pad = (n: number) => String(n).padStart(2, '0')

export const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const presetRange = (preset: Exclude<Preset, 'Custom'>) => {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  switch (preset) {
    case 'This Month':
      return { from: key(new Date(y, m, 1)), to: key(new Date(y, m + 1, 0)) }
    case 'Last Month':
      return { from: key(new Date(y, m - 1, 1)), to: key(new Date(y, m, 0)) }
    case 'This Quarter': {
      const q = Math.floor(m / 3) * 3
      return { from: key(new Date(y, q, 1)), to: key(new Date(y, q + 3, 0)) }
    }
    case 'This Year':
      return { from: `${y}-01-01`, to: `${y}-12-31` }
  }
}

export const labelClass = 'mb-1 block text-label-caps uppercase text-on-surface-variant'
