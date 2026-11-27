import {
  Archive,
  Armchair,
  Box,
  Keyboard,
  LampDesk,
  Laptop,
  Monitor,
  MousePointer2,
  Printer,
  RectangleHorizontal,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'
import type { AssetRequestStatus, AssetStatus } from '@/features/assets/api/assets'

// Categories are kinds of thing, not states, so they use the neutral/categorical
// palette — red/amber stay reserved for status (Maintenance, overdue...).
const IT = 'bg-primary/10 text-primary'
const ACCESSORY = 'bg-secondary/10 text-secondary'
const FURNITURE = 'bg-tertiary/10 text-tertiary'
const OFFICE = 'bg-on-surface-variant/10 text-on-surface-variant'

// Keyed by the seeded category codes; categories added later fall back to a box.
const CATEGORY_META: Record<string, { icon: LucideIcon; tone: string }> = {
  LAP: { icon: Laptop, tone: IT },
  MON: { icon: Monitor, tone: IT },
  PHN: { icon: Smartphone, tone: IT },
  KBD: { icon: Keyboard, tone: ACCESSORY },
  MSE: { icon: MousePointer2, tone: ACCESSORY },
  PRN: { icon: Printer, tone: OFFICE },
  CHR: { icon: Armchair, tone: FURNITURE },
  TBL: { icon: RectangleHorizontal, tone: FURNITURE },
  DSK: { icon: LampDesk, tone: FURNITURE },
  CAB: { icon: Archive, tone: FURNITURE },
}

export const categoryMeta = (code: string | undefined) => (code && CATEGORY_META[code]) || { icon: Box, tone: OFFICE }

export const STATUS_STYLES: Record<AssetStatus, string> = {
  ASSIGNED: 'bg-primary/10 text-primary',
  IN_STOCK: 'bg-success/10 text-success-text',
  UNDER_MAINTENANCE: 'bg-warning/15 text-warning-text',
  RETIRED: 'bg-on-surface-variant/10 text-on-surface-variant',
}

/** Status colours as plain values, shared by the table dots and the stat strip's distribution bar. */
export const STATUS_COLOR: Record<AssetStatus, string> = {
  ASSIGNED: 'var(--accent)',
  IN_STOCK: 'var(--success-dot)',
  UNDER_MAINTENANCE: 'var(--warning-dot)',
  RETIRED: 'var(--neutral-dot)',
}

export const REQUEST_STATUS_STYLES: Record<AssetRequestStatus, string> = {
  PENDING: 'bg-warning/10 text-warning-text',
  APPROVED: 'bg-success/10 text-success-text',
  REJECTED: 'bg-danger/10 text-danger-text',
  CANCELLED: 'bg-on-surface-variant/10 text-on-surface-variant',
}

export const PAGE_SIZE = 8

export const selectClass =
  'rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export const inputClass =
  'w-full rounded-control border border-border-base bg-surface px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export const labelClass = 'mb-1 block text-xs font-semibold text-on-surface-variant'
