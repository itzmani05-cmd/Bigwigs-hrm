import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../context/AuthContext'
import type { AuditLog, LeaveRequest, Role } from '../types/api'
import { api } from './api'
import { fetchAssetRequests, fetchAssets } from './assetsApi'
import { fetchAuditFlagSummary } from './auditFlagsApi'
import { fetchExits } from './exitApi'
import { fetchRuns } from './payrollApi'

/*
 * Read-only queries the role dashboards share. Every key starts with "dash" so the
 * dashboard's refresh button reloads them together; each query stays disabled
 * unless the signed-in user holds the permission behind it.
 */

/** Every leave request in the company (approvers only). */
export const useAllLeave = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'leave-all'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests')).data,
    enabled: hasPermission('leave-requests:approve'),
    staleTime: 60_000,
    retry: false,
  })
}

export const usePendingAssetRequests = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'asset-requests-pending'],
    queryFn: () => fetchAssetRequests({ status: 'PENDING', limit: 50 }),
    enabled: hasPermission('assets:read'),
    staleTime: 60_000,
    retry: false,
  })
}

/** Resignations and other exits (HR / Super Admin). */
export const useExits = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'exits'],
    queryFn: () => fetchExits(),
    enabled: hasPermission('exit:manage'),
    staleTime: 60_000,
    retry: false,
  })
}

/** Newest payroll run. */
export const useLatestPayrollRun = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'payroll-latest'],
    queryFn: async () => {
      const list = await fetchRuns({ limit: 1 })
      return list.items[0] ?? null
    },
    enabled: hasPermission('payroll-reports:read-all'),
    staleTime: 60_000,
    retry: false,
  })
}

export const useAuditFlagSummary = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'audit-flag-summary'],
    queryFn: fetchAuditFlagSummary,
    enabled: hasPermission('audit-flags:read'),
    staleTime: 60_000,
    retry: false,
  })
}

export const useRecentAdminActivity = (limit = 6) => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'audit-logs', limit],
    queryFn: async () => (await api.get<AuditLog[]>('/audit-logs', { params: { limit } })).data,
    enabled: hasPermission('audit-logs:read'),
    staleTime: 60_000,
    retry: false,
  })
}

/** Roles with how many people hold each one. */
export const useRolesWithCounts = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'roles'],
    queryFn: async () => (await api.get<Role[]>('/roles')).data,
    enabled: hasPermission('roles:read'),
    staleTime: 5 * 60_000,
    retry: false,
  })
}

/** `YYYY-MM-DD` of a Date in local time, to compare with date-only strings from the API. */
export const dayKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export const personName = (person: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

/** "Mon 30 Nov" */
export const shortDay = (value: string | Date) =>
  new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(value))

/** All projects (status only is needed for the dashboards). */
export const useProjectStatuses = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'projects'],
    queryFn: async () =>
      (await api.get<{ items: Array<{ id: string; status: string }> }>('/projects', { params: { limit: 200 } })).data.items,
    enabled: hasPermission('projects:read'),
    staleTime: 60_000,
    retry: false,
  })
}

/** Asset register totals by status. */
export const useAssetCounts = () => {
  const { hasPermission } = useAuth()
  return useQuery({
    queryKey: ['dash', 'asset-counts'],
    queryFn: async () => (await fetchAssets({ limit: 1 })).statusCounts,
    enabled: hasPermission('assets:read'),
    staleTime: 60_000,
    retry: false,
  })
}

/** How many records each company-setup list holds, to show setup progress. */
export const useSetupCounts = () =>
  useQuery({
    queryKey: ['dash', 'setup-counts'],
    queryFn: async () => {
      const count = async (url: string) => {
        try {
          return ((await api.get<unknown[]>(url)).data ?? []).length
        } catch {
          return null
        }
      }
      const [departments, designations, shifts, leaveTypes, holidays, policies] = await Promise.all([
        count('/departments'),
        count('/designations'),
        count('/shifts'),
        count('/leave-types'),
        count('/holidays'),
        count('/policies'),
      ])
      return { departments, designations, shifts, leaveTypes, holidays, policies }
    },
    staleTime: 5 * 60_000,
  })
