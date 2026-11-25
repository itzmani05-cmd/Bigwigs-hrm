import { z } from 'zod'

export const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(8, 'Must be at least 8 characters long.'),
  employeeCode: z.string().min(2, 'Employee code is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().optional(),
  displayName: z.string().optional(),
  departmentId: z.string().optional(),
  designationId: z.string().optional(),
  shiftId: z.string().optional(),
  employmentType: z.string().optional(),
  joiningDate: z.string().min(1, 'Joining date is required'),
  roleId: z.string().min(1, 'Select a role'),
})

export interface AssignableRole {
  id: string
  name: string
  description: string | null
}

export const DEFAULT_ROLE_NAME = 'Employee'

export const EMPLOYMENT_TYPES = [
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'INTERN', label: 'Intern' },
]

export type FormValues = z.infer<typeof schema>

export const generatePassword = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%'
  const bytes = new Uint32Array(14)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (n) => chars[n % chars.length]).join('')
}

/** 0–4: length and variety of characters. Only a hint for whoever sets the password. */
export const passwordStrength = (value: string) => {
  if (!value) return 0
  let score = 0
  if (value.length >= 8) score += 1
  if (value.length >= 12) score += 1
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score += 1
  return Math.max(score, 1)
}

export const STRENGTH = [
  { label: '', color: '' },
  { label: 'Weak', color: 'bg-danger text-danger-text' },
  { label: 'Fair', color: 'bg-warning text-warning-text' },
  { label: 'Good', color: 'bg-success text-success-text' },
  { label: 'Strong', color: 'bg-success text-success-text' },
]
