import { AlertTriangle, Info, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

const TONES = {
  warning: { box: 'border-warning/30 bg-warning/5', icon: 'text-warning-text', Icon: AlertTriangle },
  info: { box: 'border-info/30 bg-info/5', icon: 'text-info-text', Icon: Info },
} as const

interface NoticeStripProps {
  tone?: keyof typeof TONES
  title: ReactNode
  /** Muted text beside the title (hidden on small screens). */
  hint?: ReactNode
  /** Overrides the tone's default icon. */
  icon?: LucideIcon
  /** Rows or detail under the title. */
  children?: ReactNode
}

/** A flat, full-width notice for something that needs attention but doesn't block the page. */
const NoticeStrip = ({ tone = 'warning', title, hint, icon, children }: NoticeStripProps) => {
  const { box, icon: iconColor, Icon: DefaultIcon } = TONES[tone]
  const Icon = icon ?? DefaultIcon
  return (
    <section className={`rounded-control border px-4 py-3 ${box}`}>
      <div className="flex items-center gap-2">
        <Icon size={15} className={`shrink-0 ${iconColor}`} aria-hidden="true" />
        <h2 className="text-sm font-semibold text-on-surface">{title}</h2>
        {hint && <span className="hidden text-caption text-on-surface-variant md:inline">{hint}</span>}
      </div>
      {children}
    </section>
  )
}

export default NoticeStrip
