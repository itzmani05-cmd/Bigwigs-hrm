import type { ReactNode } from 'react'
import { Card } from '@/shared/components/ui/Card'

/** Guard for modules whose access isn't a single permission (see lib/access.ts). */
const RequireAccess = ({ allowed, children }: { allowed: boolean; children: ReactNode }) =>
  allowed ? (
    <>{children}</>
  ) : (
    <Card className="text-center text-sm text-on-surface-variant">
      You don&apos;t have permission to view this page.
    </Card>
  )

export default RequireAccess
