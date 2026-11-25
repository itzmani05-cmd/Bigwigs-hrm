export const STATUSES = ['ACTIVE', 'ON_LEAVE', 'INACTIVE', 'TERMINATED']

export interface Department {
  id: string
  name: string
}

export const firstOfNextMonth = () => {
  const d = new Date()
  const next = new Date(d.getFullYear(), d.getMonth() + 1, 1)
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-01`
}
