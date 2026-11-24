import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../context/AuthContext'
import { api } from './api'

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
