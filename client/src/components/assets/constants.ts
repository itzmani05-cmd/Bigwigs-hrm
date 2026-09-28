import { Armchair, Keyboard, Laptop, Monitor, MousePointer2, Printer, Smartphone, type LucideIcon } from 'lucide-react'
import type { AssetCategory, AssetStatus } from './types'

export const CATEGORY_META: Record<AssetCategory, { icon: LucideIcon; tone: string }> = {
  Laptop: { icon: Laptop, tone: 'bg-info/10 text-info-text' },
  Monitor: { icon: Monitor, tone: 'bg-secondary/10 text-secondary' },
  Keyboard: { icon: Keyboard, tone: 'bg-danger/10 text-danger-text' },
  Mouse: { icon: MousePointer2, tone: 'bg-secondary/10 text-secondary' },
  Mobile: { icon: Smartphone, tone: 'bg-primary/10 text-primary' },
  Furniture: { icon: Armchair, tone: 'bg-warning/10 text-warning-text' },
  Printer: { icon: Printer, tone: 'bg-warning/10 text-warning-text' },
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
  Furniture: 'FUR',
  Printer: 'PRN',
}

export const PAGE_SIZE = 8

export const selectClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export const inputClass =
  'w-full rounded-lg border border-border-base bg-surface px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'
