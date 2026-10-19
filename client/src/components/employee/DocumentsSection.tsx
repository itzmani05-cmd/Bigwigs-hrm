import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, FileText, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { EmployeeDocument } from '../../types/api'
import { Card, CardHeader } from '../ui/Card'
import { EmptyState, ErrorState } from '../ui/States'
import { ListSkeleton } from '../ui/Skeleton'
import { MAX_UPLOAD_BYTES, MAX_UPLOAD_LABEL } from '../../lib/uploads'

const ACCEPTED_FILE_TYPES = 'application/pdf,image/png,image/jpeg,image/webp'

const schema = z.object({
  documentType: z.string().min(1, 'Document type is required'),
  file: z
    .custom<FileList>()
    .refine((files) => files instanceof FileList && files.length === 1, 'Choose a file to upload')
    .refine((files) => !files?.[0] || files[0].size <= MAX_UPLOAD_BYTES, `File must be ${MAX_UPLOAD_LABEL} or smaller`),
  expiresAt: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const documentTypeOptions = [
  { value: '10TH_CERTIFICATE', label: '10th Certificate' },
  { value: '12TH_CERTIFICATE', label: '12th Certificate' },
  { value: 'DEGREE_CERTIFICATE', label: 'College Degree Certificate' },
  { value: 'AADHAR_CARD', label: 'Aadhar Card' },
  { value: 'PAN_CARD', label: 'PAN Card' },
]

const documentTypeLabel = (type: string) =>
  documentTypeOptions.find((option) => option.value === type)?.label ?? type

/** Sends a tab opened with window.open to `url`, cutting it off from this page first. */
const pointTabAt = (tab: Window, url: string) => {
  tab.opener = null
  tab.location.href = url
}

const DocumentsSection = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission, profile } = useAuth()
  const [showForm, setShowForm] = useState(false)

  const canView = hasPermission('employee-documents:read')
  const canCreate = hasPermission('employee-documents:create')
  const canVerify = hasPermission('employee-documents:verify')
  const canDelete = hasPermission('employee-documents:delete')

  // Uploaders can take back their own mistakes until HR verifies the document.
  const canDeleteDoc = (doc: EmployeeDocument) =>
    canDelete || (canCreate && !doc.isVerified && doc.uploadedBy === profile?.user.id)

  const queryKey = ['documents', employeeId]

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: async () => {
      const { data } = await api.get<EmployeeDocument[]>(`/employees/${employeeId}/documents`)
      return data
    },
    enabled: canView,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const createMutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const formData = new FormData()
      formData.append('documentType', values.documentType)
      formData.append('documentName', documentTypeLabel(values.documentType))
      if (values.expiresAt) formData.append('expiresAt', values.expiresAt)
      formData.append('file', values.file[0])
      const { data } = await api.post(`/employees/${employeeId}/documents`, formData)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      reset()
      setShowForm(false)
      toast.success('Document uploaded')
    },
    onError: (error) => toastApiError(error, 'Could not upload document.'),
  })

  const openDocument = async (documentId: string) => {
    // Open the tab synchronously so popup blockers allow it, then point it at the signed URL.
    const tab = window.open('', '_blank')
    try {
      const { data } = await api.get<{ url: string }>(`/employees/${employeeId}/documents/${documentId}/url`)
      if (tab) {
        pointTabAt(tab, data.url)
      } else {
        window.location.assign(data.url)
      }
    } catch (error) {
      tab?.close()
      toastApiError(error, 'Could not open document.')
    }
  }

  const verifyMutation = useMutation({
    mutationFn: (documentId: string) =>
      api.patch(`/employees/${employeeId}/documents/${documentId}/verify`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      toast.success('Document verified')
    },
    onError: (error) => toastApiError(error, 'Could not verify document.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (documentId: string) => api.delete(`/employees/${employeeId}/documents/${documentId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      toast.success('Document deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete document.'),
  })

  if (!canView) return null

  return (
    <Card>
      <CardHeader
        title="Documents"
        subtitle="Identity, compliance and other employee documents."
        action={
          canCreate && (
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              <Plus size={16} /> Add Document
            </button>
          )
        }
      />

      {showForm && (
        <form
          className="mb-5 grid grid-cols-1 gap-3 rounded-lg border border-border-base p-4 sm:grid-cols-2"
          onSubmit={handleSubmit((values) => createMutation.mutate(values))}
        >
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-on-surface">Document type</span>
            <select className={inputClass} defaultValue="" {...register('documentType')}>
              <option value="" disabled>
                Select document type
              </option>
              {documentTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-on-surface">File <span className="font-normal text-on-surface-variant">(PDF, PNG, JPEG or WebP, max {MAX_UPLOAD_LABEL})</span></span>
            <input
              type="file"
              accept={ACCEPTED_FILE_TYPES}
              className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-primary`}
              {...register('file')}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-on-surface">Expires on <span className="font-normal text-on-surface-variant">(optional)</span></span>
            <input type="date" className={inputClass} {...register('expiresAt')} />
          </label>
          {(errors.documentType || errors.file) && (
            <p className="text-sm text-danger-text sm:col-span-2">
              {errors.documentType?.message || errors.file?.message}
            </p>
          )}
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
            >
              {createMutation.isPending ? 'Uploading...' : 'Upload Document'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <ListSkeleton rows={3} trailing label="Loading documents" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load documents.')} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          message={
            canCreate
              ? 'No documents uploaded yet. Use "Add Document" to upload one.'
              : 'No documents uploaded yet.'
          }
        />
      ) : (
        <ul className="divide-y divide-border-base">
          {data.map((doc) => (
            <li key={doc.id} className="flex items-center justify-between gap-3 py-3">
              <div className="flex items-start gap-3">
                <FileText size={18} className="mt-0.5 text-on-surface-variant" />
                <div>
                  <button
                    type="button"
                    onClick={() => openDocument(doc.id)}
                    className="text-left text-sm font-semibold text-on-surface hover:underline"
                  >
                    {documentTypeLabel(doc.documentType)}
                  </button>
                  {doc.expiresAt && (
                    <p className="text-xs text-on-surface-variant">Expires {doc.expiresAt.slice(0, 10)}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {doc.isVerified ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-success-text">
                    <ShieldCheck size={14} /> Verified
                  </span>
                ) : (
                  canVerify && (
                    <button
                      type="button"
                      onClick={() => verifyMutation.mutate(doc.id)}
                      className="flex items-center gap-1 rounded-lg border border-border-base px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/5"
                    >
                      <CheckCircle2 size={14} /> Verify
                    </button>
                  )
                )}
                {canDeleteDoc(doc) && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Delete this document? You can upload it again afterwards.')) {
                        deleteMutation.mutate(doc.id)
                      }
                    }}
                    className="rounded-lg p-2 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                    aria-label="Delete document"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default DocumentsSection
