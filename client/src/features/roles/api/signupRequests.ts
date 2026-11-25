import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'

export const SIGNUP_REQUESTS_KEY = ['role-requests'] as const

/** People who signed up and wait for access. Only for users who can approve them (user-roles:assign). */
export const useSignupRequests = () => {
  const { hasPermission } = useAuth()
  const enabled = hasPermission('user-roles:assign')
  return {
    enabled,
    ...useQuery({
      queryKey: SIGNUP_REQUESTS_KEY,
      queryFn: async () => (await api.get<unknown[]>('/users/role-requests')).data,
      enabled,
      refetchInterval: 60_000,
    }),
  }
}
