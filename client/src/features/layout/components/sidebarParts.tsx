import type { ReactNode } from 'react'

export const NavLabel = ({ children }: { children: ReactNode }) => (
  <span className="min-w-0 flex-1 leading-tight">{children}</span>
)

export const UnreadBadge = ({ count }: { count: number }) => (
  <span
    role="status"
    aria-label="New unread chat messages"
    className="flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded-full bg-danger-dot px-1.5 text-[10px] font-semibold leading-none text-on-accent"
  >
    {count > 99 ? '99+' : count}
  </span>
)
