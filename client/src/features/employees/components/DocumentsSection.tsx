import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Plus,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import type { EmployeeDocument } from '@/shared/types/api'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { MAX_UPLOAD_BYTES, MAX_UPLOAD_LABEL } from '@/shared/utils/uploads'
import { inputClass } from '@/shared/components/ui/formStyles'
import { AnimatePresence, m } from 'motion/react'
import { listItem } from '@/shared/utils/motion'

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

const documentTypeOptions = [
  { value: '10TH_CERTIFICATE', label: '10th Certificate' },
  { value: '12TH_CERTIFICATE', label: '12th Certificate' },
  { value: 'DEGREE_CERTIFICATE', label: 'College Degree Certificate' },
  { value: 'AADHAR_CARD', label: 'Aadhar Card' },
  { value: 'PAN_CARD', label: 'PAN Card' },
]

const documentTypeLabel = (type: string) => documentTypeOptions.find((option) => option.value === type)?.label ?? type

/** Sends a tab opened with window.open to `url`, cutting it off from this page first. */
const pointTabAt = (tab: Window, url: string) => {
  tab.opener = null
  tab.location.href = url
}

const formatDate = (value?: string | null) =>
  value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : ''

const formatSize = (bytes?: number | null) =>
  !bytes
    ? ''
    : bytes < 1024 * 1024
      ? `${Math.max(1, Math.round(bytes / 1024))} KB`
      : `${(bytes / 1024 / 1024).toFixed(1)} MB`

type Pill = { label: string; className: string; icon: typeof ShieldCheck }

const documentPill = (doc: EmployeeDocument): Pill => {
  if (doc.expiresAt) {
    const days = Math.ceil((new Date(doc.expiresAt).getTime() - Date.now()) / 86_400_000)
    if (days < 0) return { label: 'Expired', className: 'bg-danger/10 text-danger-text', icon: AlertTriangle }
    if (days <= 30)
      return { label: `Expires in ${days}d`, className: 'bg-warning/10 text-warning-text', icon: AlertTriangle }
  }
  return doc.isVerified
    ? { label: 'Verified', className: 'bg-success/10 text-success-text', icon: ShieldCheck }
    : { label: 'Awaiting verification', className: 'bg-warning/10 text-warning-text', icon: Clock }
}

const DocumentsSection = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission, profile } = useAuth()
  const confirm = useConfirm()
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
    watch,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })
  const pickedFile = watch('file')?.[0]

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
    mutationFn: (documentId: string) => api.patch(`/employees/${employeeId}/documents/${documentId}/verify`),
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
              className="flex items-center gap-1.5 rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              <Plus size={16} /> Add Document
            </button>
          )
        }
      />

      {showForm && (
        <form
          className="mb-5 grid grid-cols-1 gap-4 rounded-surface border border-border-base bg-surface-container-low/40 p-4 sm:grid-cols-2"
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
            <span className="mb-1 block text-xs font-semibold text-on-surface">
              File{' '}
              <span className="font-normal text-on-surface-variant">
                (PDF, PNG, JPEG or WebP, max {MAX_UPLOAD_LABEL})
              </span>
            </span>
            <span className="flex cursor-pointer flex-col items-center gap-1 rounded-control border border-dashed border-border-base bg-surface-container-lowest px-4 py-5 text-center transition hover:border-primary hover:bg-primary/5">
              <UploadCloud size={22} className="text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-on-surface">
                {pickedFile ? pickedFile.name : 'Click to choose a file'}
              </span>
              <span className="text-xs text-on-surface-variant">
                {pickedFile ? formatSize(pickedFile.size) : 'Choose the scan or photo to upload'}
              </span>
              <input type="file" accept={ACCEPTED_FILE_TYPES} className="sr-only" {...register('file')} />
            </span>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-on-surface">
              Expires on <span className="font-normal text-on-surface-variant">(optional)</span>
            </span>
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
              className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
            >
              {createMutation.isPending ? 'Uploading...' : 'Upload Document'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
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
            canCreate ? 'No documents uploaded yet. Use "Add Document" to upload one.' : 'No documents uploaded yet.'
          }
        />
      ) : (
        <>
          <p className="mb-3 text-xs text-on-surface-variant">
            {data.length} {data.length === 1 ? 'document' : 'documents'} · {data.filter((doc) => doc.isVerified).length}{' '}
            verified
          </p>
          <ul className="space-y-2.5">
            <AnimatePresence initial={false} mode="popLayout">
              {data.map((doc) => {
                const pill = documentPill(doc)
                const PillIcon = pill.icon
                const meta = [
                  doc.uploadedAt && `Uploaded ${formatDate(doc.uploadedAt)}`,
                  formatSize(doc.fileSize),
                  doc.expiresAt && `Expires ${formatDate(doc.expiresAt)}`,
                ].filter(Boolean)
                return (
                  <m.li
                    key={doc.id}
                    layout
                    variants={listItem}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest p-3.5 transition-colors hover:border-primary/40"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
                        <FileText size={18} />
                      </span>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => openDocument(doc.id)}
                          className="truncate text-left text-sm font-semibold text-on-surface hover:text-primary hover:underline"
                        >
                          {documentTypeLabel(doc.documentType)}
                        </button>
                        {meta.length > 0 && (
                          <p className="mt-0.5 text-xs text-on-surface-variant">{meta.join(' · ')}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${pill.className}`}
                      >
                        <PillIcon size={13} /> {pill.label}
                      </span>
                      {!doc.isVerified && canVerify && (
                        <button
                          type="button"
                          onClick={() => verifyMutation.mutate(doc.id)}
                          className="flex items-center gap-1 rounded-control border border-border-base px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/5"
                        >
                          <CheckCircle2 size={14} /> Verify
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openDocument(doc.id)}
                        className="rounded-control p-2 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                        aria-label={`View ${documentTypeLabel(doc.documentType)}`}
                        title="View"
                      >
                        <ExternalLink size={16} />
                      </button>
                      {canDeleteDoc(doc) && (
                        <button
                          type="button"
                          onClick={async () => {
                            if (
                              await confirm({
                                title: 'Delete this document?',
                                message: 'You can upload it again afterwards.',
                                confirmLabel: 'Delete',
                              })
                            ) {
                              deleteMutation.mutate(doc.id)
                            }
                          }}
                          className="rounded-control p-2 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                          aria-label="Delete document"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </m.li>
                )
              })}
            </AnimatePresence>
          </ul>
        </>
      )}
    </Card>
  )
}

export default DocumentsSection
