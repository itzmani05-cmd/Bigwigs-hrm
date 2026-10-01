import { Archive, Armchair, Keyboard, LampDesk, Laptop, Monitor, MousePointer2, Printer, RectangleHorizontal, Smartphone, type LucideIcon } from 'lucide-react'
import type { AssetCategory, AssetStatus } from './types'

// Categories are kinds of thing, not states, so they use the neutral/categorical
// palette — red/amber stay reserved for status (Maintenance, overdue...).
const IT = 'bg-primary/10 text-primary'
const ACCESSORY = 'bg-secondary/10 text-secondary'
const FURNITURE = 'bg-tertiary/10 text-tertiary'
const OFFICE = 'bg-on-surface-variant/10 text-on-surface-variant'

export const CATEGORY_META: Record<AssetCategory, { icon: LucideIcon; tone: string }> = {
  Laptop: { icon: Laptop, tone: IT },
  Monitor: { icon: Monitor, tone: IT },
  Mobile: { icon: Smartphone, tone: IT },
  Keyboard: { icon: Keyboard, tone: ACCESSORY },
  Mouse: { icon: MousePointer2, tone: ACCESSORY },
  Printer: { icon: Printer, tone: OFFICE },
  Chair: { icon: Armchair, tone: FURNITURE },
  Table: { icon: RectangleHorizontal, tone: FURNITURE },
  Desk: { icon: LampDesk, tone: FURNITURE },
  Cabinet: { icon: Archive, tone: FURNITURE },
}

export const CATEGORIES = Object.keys(CATEGORY_META) as AssetCategory[]

export const STATUSES: AssetStatus[] = ['Assigned', 'In Stock', 'Maintenance', 'Retired']

export const STATUS_STYLES: Record<AssetStatus, string> = {
  Assigned: 'bg-success/10 text-success-text',
  'In Stock': 'bg-warning/10 text-warning-text',
  Maintenance: 'bg-danger/10 text-danger-text',
  Retired: 'bg-on-surface-variant/10 text-on-surface-variant',
}

export const CATEGORY_PREFIX: Record<AssetCategory, string> = {
  Laptop: 'LAP',
  Monitor: 'MON',
  Keyboard: 'ACC',
  Mouse: 'ACC',
  Mobile: 'PHN',
  Printer: 'PRN',
  Chair: 'CHR',
  Table: 'TBL',
  Desk: 'DSK',
  Cabinet: 'CAB',
}

export const PAGE_SIZE = 8

export const selectClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export const inputClass =
  'w-full rounded-lg border border-border-base bg-surface px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'
