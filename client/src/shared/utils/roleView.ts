import { useAuth } from '@/shared/context/AuthContext'

export type RoleView = 'project-manager' | 'team-leader' | 'default'

/** Roles that already get the org-wide admin experience, even if they also hold PM/TL. */
const ORG_WIDE_ROLES = ['Super Admin', 'Admin', 'HR']

/**
 * Which role-specific experience (dashboard, My Team) the current user sees.
 * Driven by role names from /auth/me rather than permissions, since Project
 * Manager and Team Leader overlap heavily on permissions.
 */
export const useRoleView = (): RoleView => {
  const { profile } = useAuth()
  const roles = profile?.roles ?? []
  if (roles.some((role) => ORG_WIDE_ROLES.includes(role))) return 'default'
  if (roles.includes('Project Manager')) return 'project-manager'
  if (roles.includes('Team Leader')) return 'team-leader'
  return 'default'
}
