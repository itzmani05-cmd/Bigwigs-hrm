import type { CurrentUserProfile } from '@/shared/types/api'

/** Best human name for the signed-in user: employee name, then account name, then email. */
export const profileName = (profile: CurrentUserProfile | null | undefined) =>
  profile?.displayName?.trim() || profile?.user?.fullName?.trim() || profile?.user?.email?.split('@')[0] || ''

export const initialsOf = (name: string) =>
  name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '??'
