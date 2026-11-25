import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/shared/context/AuthContext'
import { fetchClientOptions } from '@/features/invoiceBilling/api/billing'

/**
 * Billing clients a project can be linked to. Only users who can read clients
 * see the picker (`canLink`); everyone else leaves the project's client alone.
 */
export const useProjectClientOptions = (current?: { id: string; name: string } | null) => {
  const { hasPermission } = useAuth()
  const canLink = hasPermission('clients:read')
  const { data = [] } = useQuery({
    queryKey: ['clients', 'options', 'active'],
    queryFn: () => fetchClientOptions(true),
    enabled: canLink,
  })
  // Keep the current client selectable even if it has since been deactivated.
  const clients = current && !data.some((c) => c.id === current.id) ? [current, ...data] : data
  return { canLink, clients }
}
