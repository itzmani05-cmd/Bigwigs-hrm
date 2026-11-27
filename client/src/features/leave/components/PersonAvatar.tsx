import { nameOf } from '@/features/leave/utils/pendingRequests'
import Avatar from '@/shared/components/ui/Avatar'
import type { Employee } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'

const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

export const PersonAvatar = ({ employee, size = 'sm' }: { employee: Employee; size?: 'xs' | 'sm' | 'md' | 'lg' }) => (
  <Avatar
    name={nameOf(employee)}
    src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)}
    seed={seedFor(employee.id)}
    size={size}
  />
)
