import { Armchair, Keyboard, Laptop, Monitor, Printer, Smartphone, type LucideIcon } from 'lucide-react'
import type { MyAssetCategory, MyAssetStatus, RequestStatus } from './types'
import { formatDate } from '../../lib/format'

export const CATEGORY_META: Record<MyAssetCategory, { icon: LucideIcon; tone: string }> = {
  Laptop: { icon: Laptop, tone: 'bg-info/10 text-info-text' },
  Monitor: { icon: Monitor, tone: 'bg-secondary/10 text-secondary' },
  Accessory: { icon: Keyboard, tone: 'bg-danger/10 text-danger-text' },
  Mobile: { icon: Smartphone, tone: 'bg-primary/10 text-primary' },
  Furniture: { icon: Armchair, tone: 'bg-warning/10 text-warning-text' },
  Printer: { icon: Printer, tone: 'bg-warning/10 text-warning-text' },
}

export const CATEGORIES = Object.keys(CATEGORY_META) as MyAssetCategory[]

export const STATUS_STYLES: Record<MyAssetStatus, string> = {
  'In Use': 'bg-success/10 text-success-text',
  'Under Service': 'bg-warning/10 text-warning-text',
  Returned: 'bg-on-surface-variant/10 text-on-surface-variant',
}

export const REQUEST_STATUS_STYLES: Record<RequestStatus, string> = {
  Pending: 'bg-warning/10 text-warning-text',
  Approved: 'bg-success/10 text-success-text',
  Rejected: 'bg-danger/10 text-danger-text',
}

export const selectClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export const inputClass =
  'w-full rounded-lg border border-border-base bg-surface px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export const textareaClass =
  'w-full rounded-lg border border-border-base bg-surface px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export const todayFormatted = () =>
  formatDate(new Date())
