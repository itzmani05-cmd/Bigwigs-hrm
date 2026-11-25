import { createContext, useContext } from 'react'

export interface ConfirmOptions {
  title: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  /** 'danger' for destructive actions (delete, reverse…); 'primary' otherwise. */
  tone?: 'danger' | 'primary'
}

export type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>

export const ConfirmContext = createContext<ConfirmFn | null>(null)

/**
 * In-app replacement for window.confirm:
 *   const confirm = useConfirm()
 *   if (await confirm({ title: 'Delete X?', tone: 'danger' })) …
 */
export const useConfirm = (): ConfirmFn => {
  const confirm = useContext(ConfirmContext)
  if (!confirm) throw new Error('useConfirm must be used inside <ConfirmProvider>')
  return confirm
}
