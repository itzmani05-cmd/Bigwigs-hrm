import { X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useEffect, useId, type ReactNode } from 'react'

interface DrawerProps {
  title: ReactNode
  subtitle?: ReactNode
  headerActions?: ReactNode
  /** Pinned under the header and outside the scrolling body, e.g. a tab strip. */
  subHeader?: ReactNode
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  widthClassName?: string
}

/** Right-side sliding panel — the detail-view counterpart to Modal's centered dialog. */
export const Drawer = ({
  title,
  subtitle,
  headerActions,
  subHeader,
  onClose,
  children,
  footer,
  widthClassName = 'max-w-md',
}: DrawerProps) => {
  const titleId = useId()
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="anim-fade absolute inset-0 bg-scrim/50" onClick={onClose} aria-hidden="true" />
      <div
        className={`anim-slide-left relative flex h-full w-full ${widthClassName} flex-col border-l border-border-base bg-surface shadow-xl`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="flex items-start justify-between gap-2 border-b border-border-base px-5 py-3">
          <div className="min-w-0">
            <h2 id={titleId} className="text-base font-bold text-on-surface">
              {title}
            </h2>
            {subtitle && <div className="mt-0.5 text-sm text-on-surface-variant">{subtitle}</div>}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {headerActions}
            <button
              type="button"
              onClick={onClose}
              className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        {subHeader}
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="border-t border-border-base px-5 py-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}

export default Drawer
