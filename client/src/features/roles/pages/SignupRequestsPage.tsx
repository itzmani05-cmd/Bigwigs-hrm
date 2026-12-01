import RoleRequestsCard from '@/features/roles/components/RoleRequestsCard'
import RequireAccess from '@/features/layout/components/RequireAccess'
import PageHeader from '@/shared/components/ui/PageHeader'
import { useAuth } from '@/shared/context/AuthContext'

const SignupRequestsPage = () => {
  const { hasPermission } = useAuth()
  return (
    <RequireAccess allowed={hasPermission('employees:create')}>
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Sign-up requests"
          subtitle="Choose a role and approve to give access. Cancel deletes the sign-up."
        />
        <RoleRequestsCard />
      </div>
    </RequireAccess>
  )
}

export default SignupRequestsPage
