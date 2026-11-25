import type { ReactNode } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { Card } from '@/shared/components/ui/Card'

const RequirePermission = ({ permission, children }: { permission: string; children: ReactNode }) => {
  const { hasPermission } = useAuth()

  if (!hasPermission(permission)) {
    return (
      <Card className="text-center text-sm text-on-surface-variant">
        You don&apos;t have permission to view this page.
      </Card>
    )
  }

  return <>{children}</>
}

export default RequirePermission
