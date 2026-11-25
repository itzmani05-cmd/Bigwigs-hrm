import type { ReactNode } from 'react'

/**
 * One text node does double duty: it is the label in the mobile drawer and, in
 * the icon rail, a tooltip to the right of the icon (dark pill, 8px away, shown
 * after a 300ms hover or on keyboard focus).
 */
export const NavLabel = ({ children }: { children: ReactNode }) => (
  <span className="truncate md:pointer-events-none md:absolute md:left-full md:z-50 md:ml-2 md:whitespace-nowrap md:rounded-full md:bg-ink md:px-3 md:py-1.5 md:text-xs md:font-medium md:text-on-accent md:opacity-0 md:shadow-md md:transition-opacity md:duration-100 md:group-hover:opacity-100 md:group-hover:delay-300 md:group-focus-visible:opacity-100">
    {children}
  </span>
)

export const UnreadBadge = ({ count }: { count: number }) => (
  <span
    role="status"
    aria-label="New unread chat messages"
    className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-dot px-1 text-[10px] font-semibold leading-none text-on-accent md:-right-0.5 md:-top-0.5"
  >
    {count > 99 ? '99+' : count}
  </span>
)

export const Divider = () => (
  <div aria-hidden="true" className="hidden h-[13px] shrink-0 items-center justify-center md:flex">
    <span className="h-px w-7 bg-sidebar-border" />
  </div>
)

