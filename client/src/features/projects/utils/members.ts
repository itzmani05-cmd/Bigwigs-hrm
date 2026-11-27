export const ROLES = ['OWNER', 'MANAGER', 'MEMBER', 'VIEWER'] as const

export type Role = (typeof ROLES)[number]

export const ROLE_META: Record<Role, { label: string; hint: string; pill: string }> = {
  OWNER: { label: 'Owner', hint: 'Full control of the project', pill: 'bg-primary/10 text-primary' },
  MANAGER: { label: 'Manager', hint: 'Runs the project and its team', pill: 'bg-secondary/10 text-secondary' },
  MEMBER: { label: 'Member', hint: 'Works on tasks', pill: 'bg-tertiary/10 text-tertiary' },
  VIEWER: {
    label: 'Viewer',
    hint: 'Can follow along, read-only',
    pill: 'bg-on-surface-variant/10 text-on-surface-variant',
  },
}

export const roleMeta = (role: string) =>
  ROLE_META[role as Role] ?? { label: role, hint: '', pill: 'bg-surface-container-high text-on-surface-variant' }

export const personName = (person: { displayName: string | null; firstName: string; lastName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

/** Stable avatar colour per person, not per row position. */
export const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)
