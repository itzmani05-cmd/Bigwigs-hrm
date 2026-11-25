import { useAuth } from '@/shared/context/AuthContext'
import type { Employee } from '@/shared/types/api'
import { MoreHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

export const RowActionsMenu = ({
  employee,
  onToggleStatus,
  isMutating,
}: {
  employee: Employee
  onToggleStatus: (employee: Employee) => void
  isMutating: boolean
}) => {
  const { hasPermission } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isActive = employee.employmentStatus === 'ACTIVE'
  const canToggle = hasPermission(isActive ? 'employees:deactivate' : 'employees:activate')

  useEffect(() => {
    if (!open) return
    const onClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant transition hover:bg-page hover:text-on-surface"
        aria-label="Row actions"
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-44 rounded-[14px] border border-border-base bg-surface-container-lowest p-1.5 shadow-[0_8px_24px_rgba(20,22,26,0.10)]">
          <Link
            to={`/employees/${employee.id}`}
            className="block rounded-[10px] px-3 py-2 text-sm text-on-surface hover:bg-page"
            onClick={() => setOpen(false)}
          >
            View profile
          </Link>
          {canToggle && (
            <button
              type="button"
              disabled={isMutating}
              onClick={() => {
                setOpen(false)
                onToggleStatus(employee)
              }}
              className="block w-full rounded-[10px] px-3 py-2 text-left text-sm text-on-surface hover:bg-page disabled:opacity-60"
            >
              {isActive ? 'Deactivate' : 'Activate'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
