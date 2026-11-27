import { useQuery } from '@tanstack/react-query'
import RoleRequestsCard from '@/features/roles/components/RoleRequestsCard'
import RequireAccess from '@/features/layout/components/RequireAccess'
import PageHeader from '@/shared/components/ui/PageHeader'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import type { Role } from '@/shared/types/api'

const SignupRequestsPage = () => {
  const { hasPermission } = useAuth()
  // Only needed to offer a role to people who signed up without choosing one.
  const { data: roles } = useQuery({
    queryKey: ['roles'],
    queryFn: async () => (await api.get<Role[]>('/roles')).data,
    enabled: hasPermission('roles:read'),
  })
  return (
    <RequireAccess allowed={hasPermission('user-roles:assign')}>
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Sign-up requests"
          subtitle="New people waiting for access. Approve to let them sign in, or reject."
        />
        <RoleRequestsCard roles={roles ?? []} />
      </div>
    </RequireAccess>
  )
}

export default SignupRequestsPage
