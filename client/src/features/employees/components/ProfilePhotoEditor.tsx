import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Camera, Loader2, Trash2 } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { ME_QUERY_KEY, useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { api, toastApiError } from '@/shared/api/client'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import type { Employee } from '@/shared/types/api'
import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'
import PhotoCropModal from './PhotoCropModal'
import { MAX_UPLOAD_LABEL, uploadSizeError } from '@/shared/utils/uploads'

const ACCEPTED_PHOTO_TYPES = 'image/png,image/jpeg,image/webp'

interface ProfilePhotoEditorProps {
  /** Only the id and photo are needed, so the signed-in profile can be passed in (no employees:read required). */
  employee: Pick<Employee, 'id' | 'profilePhotoUrl'>
  initials: string
  /** Extra overlay on the photo, e.g. a status dot. */
  children?: ReactNode
  /** `md` is the compact 96px avatar used in the profile header. */
  size?: 'lg' | 'md'
}

/** Large profile photo with change/remove controls for whoever may edit it. */
const ProfilePhotoEditor = ({ employee, initials, children, size = 'lg' }: ProfilePhotoEditorProps) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { profile, hasPermission } = useAuth()
  const inputRef = useRef<HTMLInputElement>(null)
  // The picture just chosen, waiting for the person to frame it before it uploads.
  const [pendingFile, setPendingFile] = useState<File | null>(null)

  const isSelf = !!profile?.employeeId && profile.employeeId === employee.id
  const canEdit = isSelf || hasPermission('employees:update')

  const onPhotoChanged = (profilePhotoUrl: string | null) => {
    queryClient.setQueryData<Employee>(['employee', employee.id], (current) =>
      current ? { ...current, profilePhotoUrl } : current,
    )
    queryClient.invalidateQueries({ queryKey: ['employees'] })
    if (isSelf) queryClient.invalidateQueries({ queryKey: ME_QUERY_KEY })
  }

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData()
      formData.append('file', file)
      const { data } = await api.post<{ profilePhotoUrl: string }>(`/employees/${employee.id}/photo`, formData)
      return data
    },
    onSuccess: (data) => {
      onPhotoChanged(data.profilePhotoUrl)
      toast.success('Photo updated')
    },
    onError: (error) => toastApiError(error, 'Could not upload photo.'),
  })

  const removeMutation = useMutation({
    mutationFn: () => api.delete(`/employees/${employee.id}/photo`),
    onSuccess: () => {
      onPhotoChanged(null)
      toast.success('Photo removed')
    },
    onError: (error) => toastApiError(error, 'Could not remove photo.'),
  })

  const onFileChosen = (file: File | undefined) => {
    if (inputRef.current) inputRef.current.value = ''
    if (file) setPendingFile(file)
  }

  // The size limit applies to the cropped picture (a small square), not the original camera shot.
  const onCropped = (cropped: File) => {
    setPendingFile(null)
    const tooLarge = uploadSizeError(cropped)
    if (tooLarge) {
      toast.error(tooLarge)
      return
    }
    uploadMutation.mutate(cropped)
  }

  const isBusy = uploadMutation.isPending || removeMutation.isPending

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <div
          className={`relative flex items-center justify-center overflow-hidden rounded-full bg-primary-container font-bold text-on-primary ${size === 'md' ? 'h-24 w-24 bg-accent text-3xl font-semibold text-on-accent' : 'h-32 w-32 border-4 border-surface text-3xl shadow-sm'}`}
        >
          {initials}
          <AvatarPhoto src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} alt="" />
          {isBusy && (
            <div className="absolute inset-0 flex items-center justify-center bg-scrim/40">
              <Loader2 size={28} className="animate-spin text-on-accent" aria-label="Saving photo" />
            </div>
          )}
        </div>
        {canEdit && (
          <>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={isBusy}
              className={`absolute flex items-center justify-center rounded-full border-2 border-surface shadow-sm disabled:opacity-60 ${size === 'md' ? '-bottom-0.5 -right-0.5 h-7 w-7 bg-ink text-on-accent hover:bg-black' : 'bottom-1 left-1 h-9 w-9 bg-primary text-on-primary hover:bg-primary-container'}`}
              aria-label={employee.profilePhotoUrl ? 'Change photo' : 'Upload photo'}
              title={`${employee.profilePhotoUrl ? 'Change photo' : 'Upload photo'} (max ${MAX_UPLOAD_LABEL})`}
            >
              <Camera size={size === 'md' ? 13 : 16} />
            </button>
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED_PHOTO_TYPES}
              className="hidden"
              onChange={(event) => onFileChosen(event.target.files?.[0])}
            />
          </>
        )}
        {children}
      </div>
      {pendingFile && <PhotoCropModal file={pendingFile} onCancel={() => setPendingFile(null)} onConfirm={onCropped} />}
      {canEdit && employee.profilePhotoUrl && (
        <button
          type="button"
          disabled={isBusy}
          onClick={async () => {
            if (
              await confirm({
                title: 'Remove profile photo?',
                message: 'Their initials will be shown instead.',
                confirmLabel: 'Remove',
                tone: 'danger',
              })
            )
              removeMutation.mutate()
          }}
          className="flex items-center gap-1 text-xs font-semibold text-on-surface-variant hover:text-danger-text disabled:opacity-60"
        >
          <Trash2 size={12} /> Remove photo
        </button>
      )}
    </div>
  )
}

export default ProfilePhotoEditor
