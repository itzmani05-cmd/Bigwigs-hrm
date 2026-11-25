export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

export interface IdName {
  id: string
  name: string
}

export interface EmployeeBrief {
  id: string
  employeeCode: string
  name: string
  email: string
  profilePhotoUrl: string | null
  employmentType: string | null
  employmentStatus: string
  department: IdName | null
  designation: IdName | null
  shift: { id: string; name: string; code: string } | null
}
