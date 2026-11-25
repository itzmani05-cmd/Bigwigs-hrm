import type { LucideIcon } from 'lucide-react'

/**
 * The sidebar is grouped by who a page is for, so a long list reads as a few
 * short ones: your own things, shared work, managing people, company-wide
 * tools. A section with nothing visible to the user is left out entirely.
 */
export type SectionId = 'main' | 'mine' | 'work' | 'people' | 'company' | 'admin'

/** Order of pages inside a section: what people open most comes first. */
export const NAV_ORDER = [
  '/dashboard',
  '/attendance',
  '/leave',
  '/payroll',
  '/my-assets',
  '/onboarding',
  '/exit',
  '/exit-tasks',
  '/my-team',
  '/projects',
  '/chat',
  '/attendance/team',
  '/employees',
  '/signup-requests',
  '/leave/approvals',
  '/offboarding',
  '/policies',
  '/calendar',
  '/assets',
]

export const SECTIONS: { id: SectionId; label?: string }[] = [
  { id: 'main' },
  { id: 'mine', label: 'My work' },
  { id: 'work', label: 'Work' },
  { id: 'people', label: 'People' },
  { id: 'company', label: 'Company' },
  { id: 'admin', label: 'Administration' },
]

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  section: SectionId
  show?: boolean
  badge?: number
}

/** A resolved sidebar entry: one icon in the rail, one row in the More menu or the drawer. */
export interface Entry {
  key: string
  to: string
  label: string
  icon: LucideIcon
  section: SectionId
  badge?: number
  /** Match only the exact path (Attendance vs Team Attendance, Leave vs Leave Approvals). */
  end?: boolean
  /** Active for a whole area (all Payroll or Invoice & Billing tabs), not just the link target. */
  area?: string
}

export const isEntryActive = (entry: Entry, pathname: string) => {
  if (entry.area) return pathname.startsWith(entry.area)
  if (entry.end) return pathname === entry.to
  return pathname === entry.to || pathname.startsWith(`${entry.to}/`)
}
