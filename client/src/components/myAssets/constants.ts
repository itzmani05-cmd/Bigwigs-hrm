import { Archive, Armchair, Keyboard, LampDesk, Laptop, Monitor, Printer, RectangleHorizontal, Smartphone, type LucideIcon } from 'lucide-react'
import type { MyAssetCategory, MyAssetStatus, RequestStatus } from './types'
import { formatDate } from '../../lib/format'

export const CATEGORY_META: Record<MyAssetCategory, { icon: LucideIcon; tone: string }> = {
  Laptop: { icon: Laptop, tone: 'bg-primary/10 text-primary' },
  Monitor: { icon: Monitor, tone: 'bg-primary/10 text-primary' },
  Mobile: { icon: Smartphone, tone: 'bg-primary/10 text-primary' },
  Accessory: { icon: Keyboard, tone: 'bg-secondary/10 text-secondary' },
  Printer: { icon: Printer, tone: 'bg-on-surface-variant/10 text-on-surface-variant' },
  Chair: { icon: Armchair, tone: 'bg-tertiary/10 text-tertiary' },
  Table: { icon: RectangleHorizontal, tone: 'bg-tertiary/10 text-tertiary' },
  Desk: { icon: LampDesk, tone: 'bg-tertiary/10 text-tertiary' },
  Cabinet: { icon: Archive, tone: 'bg-tertiary/10 text-tertiary' },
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
