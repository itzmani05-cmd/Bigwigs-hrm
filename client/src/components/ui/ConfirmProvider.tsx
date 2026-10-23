import { AlertTriangle, HelpCircle } from 'lucide-react'
import { useCallback, useRef, useState, type ReactNode } from 'react'
import { ConfirmContext, type ConfirmOptions } from '../../context/confirmContext'
import { Modal } from './Modal'

/** Renders the shared confirmation popup used through useConfirm(). */
export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [options, setOptions] = useState<ConfirmOptions | null>(null)
  const resolveRef = useRef<((value: boolean) => void) | null>(null)

  const confirm = useCallback(
    (next: ConfirmOptions) =>
      new Promise<boolean>((resolve) => {
        // A second confirm while one is open cancels the first.
        resolveRef.current?.(false)
        resolveRef.current = resolve
        setOptions(next)
      }),
    [],
  )

  const close = useCallback((result: boolean) => {
    resolveRef.current?.(result)
    resolveRef.current = null
    setOptions(null)
  }, [])

  const danger = (options?.tone ?? 'danger') === 'danger'
  const Icon = danger ? AlertTriangle : HelpCircle

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {options && (
        <Modal title={options.title} onClose={() => close(false)} widthClassName="max-w-md">
          <div className="flex items-start gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                danger ? 'bg-danger/10 text-danger-text' : 'bg-primary/10 text-primary'
              }`}
            >
              <Icon size={20} />
            </span>
            {options.message && <p className="pt-2 text-sm text-on-surface-variant">{options.message}</p>}
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => close(false)}
              className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
            >
              {options.cancelLabel ?? 'Cancel'}
            </button>
            <button
              type="button"
              autoFocus
              onClick={() => close(true)}
              className={`rounded-control px-4 py-2 text-sm font-semibold text-on-primary transition ${
                danger ? 'bg-danger hover:opacity-90' : 'bg-primary hover:bg-primary-container'
              }`}
            >
              {options.confirmLabel ?? 'Confirm'}
            </button>
          </div>
        </Modal>
      )}
    </ConfirmContext.Provider>
  )
}

export default ConfirmProvider
