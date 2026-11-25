import { api } from '@/shared/api/client'

/** Matches the server's limit for policy files (policies.storage.ts). */
const MAX_POLICY_BYTES = 5 * 1024 * 1024
export const MAX_POLICY_LABEL = '5 MB'

export const POLICY_FILE_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx'
export const POLICY_FILE_LABEL = 'PDF, Word or Excel'

const POLICY_EXTENSIONS = ['pdf', 'doc', 'docx', 'xls', 'xlsx']

export interface Policy {
  id: string
  title: string
  category: string
  description: string | null
  fileName: string
  fileSize: number | null
  mimeType: string | null
  createdAt: string
  updatedAt: string
  uploadedByName: string | null
}

/** An error message when the file can't be uploaded as a policy, otherwise null. */
export const policyFileError = (file: File) => {
  const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!POLICY_EXTENSIONS.includes(extension)) return `Choose a ${POLICY_FILE_LABEL} file.`
  if (file.size > MAX_POLICY_BYTES) {
    return `"${file.name}" is ${(file.size / (1024 * 1024)).toFixed(1)} MB. Files must be ${MAX_POLICY_LABEL} or smaller.`
  }
  return null
}

/** 2048 -> "2.0 KB" */
export const formatFileSize = (bytes: number | null | undefined) => {
  if (bytes === null || bytes === undefined) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const fetchPolicies = () => api.get<Policy[]>('/policies').then((r) => r.data)

export const fetchPolicyCategories = () => api.get<string[]>('/policies/categories').then((r) => r.data)

export interface PolicyInput {
  title: string
  category: string
  description: string
  /** Required when adding; on an edit, sending one replaces the stored file. */
  file?: File
}

const toFormData = ({ title, category, description, file }: PolicyInput) => {
  const form = new FormData()
  form.append('title', title)
  form.append('category', category)
  // Always sent, so an emptied description is cleared on an edit.
  form.append('description', description)
  if (file) form.append('file', file)
  return form
}

export const createPolicy = (input: PolicyInput) =>
  api.post<Policy>('/policies', toFormData(input)).then((r) => r.data)

export const updatePolicy = (id: string, input: PolicyInput) =>
  api.patch<Policy>(`/policies/${id}`, toFormData(input)).then((r) => r.data)

export const deletePolicy = (id: string) => api.delete(`/policies/${id}`).then((r) => r.data)

export const fetchPolicyUrl = (id: string) =>
  api.get<{ url: string }>(`/policies/${id}/url`).then((r) => r.data.url)

export interface PolicyAcknowledgement {
  policyId: string
  acknowledgedAt: string
}

export const POLICY_ACKNOWLEDGEMENTS_KEY = ['policy-acknowledgements', 'me'] as const

/** Policies the signed-in employee has already confirmed. */
export const fetchMyPolicyAcknowledgements = () =>
  api.get<PolicyAcknowledgement[]>('/policies/acknowledgements/me').then((r) => r.data)

export const acknowledgePolicy = (id: string) =>
  api.post<PolicyAcknowledgement>(`/policies/${id}/acknowledge`).then((r) => r.data)
