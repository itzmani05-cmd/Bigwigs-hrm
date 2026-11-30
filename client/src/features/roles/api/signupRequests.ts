import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'

const SIGNUP_REQUESTS_KEY = ['role-requests'] as const

/** People who signed up and wait for access. Only for users who can approve them (employees:create: HR and admins). */
export const useSignupRequests = () => {
  const { hasPermission } = useAuth()
  const enabled = hasPermission('employees:create')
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
