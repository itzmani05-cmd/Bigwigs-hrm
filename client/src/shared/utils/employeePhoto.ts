import { api } from '@/shared/api/client'

/**
 * <img> URL for an employee's profile photo, or null when they have none.
 *
 * Photos live in a private bucket, so the API redirects to a short-lived
 * signed URL. The stored key is appended so a new photo gets a new URL and
 * the browser never shows a cached old one.
 */
export const employeePhotoSrc = (employeeId: string | null | undefined, profilePhotoUrl: string | null | undefined) => {
  if (!employeeId || !profilePhotoUrl) return null
  return `${api.defaults.baseURL}/employees/${employeeId}/photo?v=${encodeURIComponent(profilePhotoUrl)}`
}
