import { useQuery, useQueryClient } from '@tanstack/react-query'
import * as Sentry from '@sentry/react'
import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { toast } from 'sonner'
import { api, setUnauthorizedHandler } from '@/shared/api/client'
import type { CurrentUserProfile } from '@/shared/types/api'

interface LoginPayload {
  email: string
  password: string
}

interface RegisterPayload {
  fullName: string
  email: string
  password: string
  requestedRoleId?: string
}

interface AuthContextValue {
  profile: CurrentUserProfile | null
  isLoading: boolean
  isAuthenticated: boolean
  hasPermission: (permission: string) => boolean
  login: (payload: LoginPayload) => Promise<CurrentUserProfile>
  /** Creates the account only; it cannot sign in until an administrator approves it. */
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<unknown>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const ME_QUERY_KEY = ['auth', 'me'] as const

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: async () => {
      const { data } = await api.get<CurrentUserProfile>('/auth/me')
      return data
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  })

  const profile = data ?? null

  // A 401 on a normal request means the session ended (expired or revoked).
  // Clearing the profile sends ProtectedRoute to the login page, which brings
  // the user back to where they were after signing in.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      if (!queryClient.getQueryData(ME_QUERY_KEY)) return
      queryClient.setQueryData(ME_QUERY_KEY, null)
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== ME_QUERY_KEY[0] })
      toast.info('Your session has ended. Please sign in again.')
    })
    return () => setUnauthorizedHandler(null)
  }, [queryClient])

  // Tell Sentry who is affected, by internal id and role only (no name/email).
  const userId = profile?.user.id
  const role = profile?.roles?.[0]
  useEffect(() => {
    Sentry.setUser(userId ? { id: userId } : null)
    Sentry.setTag('role', role ?? 'none')
  }, [userId, role])

  const value = useMemo<AuthContextValue>(
    () => ({
      profile,
      isLoading,
      isAuthenticated: Boolean(profile),
      hasPermission: (permission: string) => profile?.permissions.includes(permission) ?? false,
      login: async ({ email, password }) => {
        await api.post('/auth/login', { email, password })
        const { data: me } = await api.get<CurrentUserProfile>('/auth/me')
        queryClient.setQueryData(ME_QUERY_KEY, me)
        return me
      },
      register: async ({ fullName, email, password, requestedRoleId }) => {
        await api.post('/auth/register', { fullName, email, password, requestedRoleId })
      },
      logout: async () => {
        await api.post('/auth/logout')
        queryClient.setQueryData(ME_QUERY_KEY, null)
        await queryClient.invalidateQueries()
      },
      refresh: () => queryClient.invalidateQueries({ queryKey: ME_QUERY_KEY }),
    }),
    [profile, isLoading, queryClient],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
