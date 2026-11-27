import { X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useEffect, type ReactNode } from 'react'

interface ModalProps {
  title: ReactNode
  subtitle?: string
  headerActions?: ReactNode
  onClose: () => void
  children: ReactNode
  widthClassName?: string
  /** Dim the page behind the modal. Defaults to true. */
  dimBackdrop?: boolean
}

export const Modal = ({
  title,
  subtitle,
  headerActions,
  onClose,
  children,
  widthClassName = 'max-w-lg',
  dimBackdrop = true,
}: ModalProps) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <div
        className={`anim-fade absolute inset-0 ${dimBackdrop ? 'bg-scrim/50' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`anim-pop relative flex max-h-[calc(var(--app-vh)*90)] w-full ${widthClassName} flex-col overflow-hidden rounded-surface border border-border-base bg-surface shadow-xl`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-2 border-b border-border-base px-4 py-3 sm:px-5">
          <div className="min-w-0 break-words">
            <h2 className="text-base font-bold text-on-surface">{title}</h2>
            {subtitle && <p className="mt-0.5 text-sm text-on-surface-variant">{subtitle}</p>}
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
        <div className="min-h-0 overflow-y-auto px-4 py-4 sm:px-5">{children}</div>
      </div>
    </div>,
    document.body,
  )
}

export default Modal
