import type { LucideIcon } from 'lucide-react'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '@/shared/components/ui/Card'

export type Tone = 'good' | 'warn' | 'bad' | 'info' | 'primary' | 'neutral'

const TONE_PILL: Record<Tone, string> = {
  good: 'bg-success/10 text-success-text',
  warn: 'bg-warning/10 text-warning-text',
  bad: 'bg-danger/10 text-danger-text',
  info: 'bg-info/10 text-info-text',
  primary: 'bg-primary/10 text-primary',
  neutral: 'bg-surface-container-high text-on-surface-variant',
}

const TONE_BAR: Record<Tone, string> = {
  good: 'bg-success',
  warn: 'bg-warning',
  bad: 'bg-danger',
  info: 'bg-info',
  primary: 'bg-primary',
  neutral: 'bg-outline',
}

/** Small rounded status label. */
export const Pill = ({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) => (
  <span
    className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${TONE_PILL[tone]}`}
  >
    {children}
  </span>
)

const BTN =
  'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition'

/** Link styled as a button: `primary` is the filled accent button, otherwise an outlined one. */
export const ActionLink = ({
  to,
  children,
  primary = false,
  small = false,
}: {
  to: string
  children: ReactNode
  primary?: boolean
  small?: boolean
}) => (
  <Link
    to={to}
    className={`${BTN} ui-btn ${primary ? '' : 'ui-btn-secondary'} ${small ? '!px-3 !py-1.5 text-[13px]' : ''} ${
      primary
        ? 'bg-primary text-on-primary hover:bg-primary-container'
        : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
    }`}
  >
    {children}
  </Link>
)

const PanelHead = ({ title, meta }: { title: string; meta?: ReactNode }) => (
  <div className="flex items-center justify-between gap-3 px-5 pb-3 pt-4">
    <h2 className="text-[15px] font-semibold tracking-tight text-on-surface">{title}</h2>
    {meta && <div className="text-xs text-on-surface-variant">{meta}</div>}
  </div>
)

/** Panel with the dashboard heading style: title left, a muted note or link right. */
export const Panel = ({
  title,
  meta,
  children,
  className = '',
  tinted = false,
}: {
  title: string
  meta?: ReactNode
  children: ReactNode
  className?: string
  /** Soft accent background for the one panel that should draw the eye. */
  tinted?: boolean
}) => (
  <Card className={`flex flex-col !p-0 ${tinted ? '!border-primary/20 !bg-primary/5' : ''} ${className}`}>
    <PanelHead title={title} meta={meta} />
    <div className="flex-1 px-5 pb-5">{children}</div>
  </Card>
)

/** Panel whose rows carry their own padding (the attention list). */
export const FlushPanel = ({ title, meta, children }: { title: string; meta?: ReactNode; children: ReactNode }) => (
  <Card className="flex flex-col !p-0">
    <PanelHead title={title} meta={meta} />
    {children}
  </Card>
)

export const PanelLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-primary hover:underline">
    {children}
    <ChevronRight size={13} />
  </Link>
)

/** One "needs your attention" row: icon, headline, detail line and a single action. */
export const AttentionRow = ({
  icon: Icon,
  tone = 'primary',
  title,
  detail,
  action,
}: {
  icon: LucideIcon
  tone?: Tone
  title: string
  detail?: string
  action: { label: string; to: string; primary?: boolean }
}) => (
  <li className="flex items-center gap-3 border-t border-border-soft px-5 py-3.5">
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${TONE_PILL[tone]}`}>
      <Icon size={17} />
    </span>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-semibold text-on-surface">{title}</p>
      {detail && <p className="truncate text-xs text-on-surface-variant">{detail}</p>}
    </div>
    <ActionLink to={action.to} primary={action.primary} small>
      {action.label}
    </ActionLink>
  </li>
)

/** Labelled horizontal bar: "Engineering ▬▬▬ 9 of 12 in". */
export const MeterRow = ({
  label,
  value,
  max,
  tone = 'primary',
  caption,
}: {
  label: string
  value: number
  max: number
  tone?: Tone
  caption?: ReactNode
}) => (
  <div>
    <div className="flex items-baseline justify-between gap-2 text-sm">
      <span className="truncate font-medium text-on-surface">{label}</span>
      <span className="shrink-0 text-xs text-on-surface-variant">{caption}</span>
    </div>
    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
      <div
        className={`h-full rounded-full ${TONE_BAR[tone]}`}
        style={{ width: `${max ? Math.min(100, (value / max) * 100) : 0}%` }}
      />
    </div>
  </div>
)

/** Small figure inside a panel (JOINING / LEAVING style). */
export const MiniStat = ({ label, value, note }: { label: string; value: ReactNode; note?: string }) => (
  <div className="min-w-0 rounded-control border border-border-soft px-3.5 py-3">
    <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{label}</p>
    <p className="mt-1 text-2xl font-medium leading-none tabular-nums text-on-surface">{value}</p>
    {note && <p className="mt-1 truncate text-xs text-on-surface-variant">{note}</p>}
  </div>
)

export const ListEmpty = ({ children }: { children: ReactNode }) => (
  <p className="py-6 text-center text-sm text-on-surface-variant">{children}</p>
)

/** "5 things need you today" style sentence. */
export const needsSentence = (count: number, noun = 'thing') =>
  count === 0
    ? 'Nothing needs you right now. Everything is on track.'
    : `${count} ${noun}${count === 1 ? '' : 's'} ${count === 1 ? 'needs' : 'need'} you today.`
