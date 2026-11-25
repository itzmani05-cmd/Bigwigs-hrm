import {
  Bell,
  Box,
  CalendarDays,
  FileCheck2,
  Flag,
  Landmark,
  MessageSquare,
  Receipt,
  SquareCheckBig,
  Timer,
  UserMinus,
  UserPlus,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { differenceInCalendarDays, isToday, isYesterday } from 'date-fns'
import type { AppNotification } from '@/features/notifications/api/notifications'

export type NotificationTone = 'primary' | 'info' | 'good' | 'warn' | 'bad' | 'neutral'

export interface NotificationMeta {
  /** Category shown on the row and used by the page's filter chips. */
  category: string
  icon: LucideIcon
  tone: NotificationTone
}

/** First matching prefix wins, so keep the specific ones first. */
const RULES: Array<{ prefix: string; meta: NotificationMeta }> = [
  { prefix: 'LEAVE_', meta: { category: 'Leave', icon: CalendarDays, tone: 'info' } },
  { prefix: 'PAYSLIP_', meta: { category: 'Payroll', icon: Wallet, tone: 'good' } },
  { prefix: 'PAYMENT_', meta: { category: 'Payroll', icon: Wallet, tone: 'bad' } },
  { prefix: 'INVOICE_', meta: { category: 'Billing', icon: Receipt, tone: 'warn' } },
  { prefix: 'TASK_', meta: { category: 'Tasks', icon: SquareCheckBig, tone: 'primary' } },
  { prefix: 'CHAT_', meta: { category: 'Chat', icon: MessageSquare, tone: 'primary' } },
  { prefix: 'DOCUMENT_', meta: { category: 'Documents', icon: FileCheck2, tone: 'neutral' } },
  { prefix: 'ASSET_', meta: { category: 'Assets', icon: Box, tone: 'neutral' } },
  { prefix: 'EXIT_', meta: { category: 'Exit', icon: UserMinus, tone: 'warn' } },
  { prefix: 'BANK_', meta: { category: 'Profile', icon: Landmark, tone: 'neutral' } },
  { prefix: 'ROLE_', meta: { category: 'Access', icon: UserPlus, tone: 'primary' } },
  { prefix: 'SHIFT_', meta: { category: 'Shifts', icon: Timer, tone: 'info' } },
  { prefix: 'AUDIT_', meta: { category: 'Audit', icon: Flag, tone: 'bad' } },
]

const FALLBACK: NotificationMeta = { category: 'General', icon: Bell, tone: 'neutral' }

/** Types that need action soon get a warning colour whatever their category. */
const URGENT = /(OVERDUE|ESCALATED|FAILED|EXPIRING|ALERT)/

export const notificationMeta = (type: string): NotificationMeta => {
  const found = RULES.find((rule) => type.startsWith(rule.prefix))?.meta ?? FALLBACK
  return URGENT.test(type) ? { ...found, tone: 'warn' } : found
}

export const TONE_TILE: Record<NotificationTone, string> = {
  primary: 'bg-primary/10 text-primary',
  info: 'bg-info/10 text-info-text',
  good: 'bg-success/10 text-success-text',
  warn: 'bg-warning/10 text-warning-text',
  bad: 'bg-danger/10 text-danger-text',
  neutral: 'bg-surface-container-high text-on-surface-variant',
}

export type NotificationGroup = { label: string; items: AppNotification[] }

/** Newest-first list split into Today / Yesterday / This week / Earlier. */
export const groupByDay = (items: AppNotification[], now = new Date()): NotificationGroup[] => {
  const buckets: NotificationGroup[] = [
    { label: 'Today', items: [] },
    { label: 'Yesterday', items: [] },
    { label: 'This week', items: [] },
    { label: 'Earlier', items: [] },
  ]
  for (const item of items) {
    const date = new Date(item.createdAt)
    const bucket = isToday(date) ? 0 : isYesterday(date) ? 1 : differenceInCalendarDays(now, date) < 7 ? 2 : 3
    buckets[bucket].items.push(item)
  }
  return buckets.filter((bucket) => bucket.items.length > 0)
}
