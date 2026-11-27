import { useTaskAttachments } from '@/features/projects/hooks/useTaskAttachments'
import { formatBytes, personName } from '@/features/projects/utils/taskDisplay'
import { api } from '@/shared/api/client'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState } from '@/shared/components/ui/States'
import { formatDate } from '@/shared/utils/format'
import { MAX_UPLOAD_LABEL, uploadSizeError } from '@/shared/utils/uploads'
import { Download, Paperclip, Trash2 } from 'lucide-react'
import { useRef } from 'react'
import { toast } from 'sonner'

const TaskAttachments = ({ files }: { files: ReturnType<typeof useTaskAttachments> }) => {
  const { attachments, uploadMutation, deleteAttachmentMutation } = files
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div>
      <p className="mb-2 text-label-caps uppercase text-on-surface-variant">Attachments</p>
      {!attachments ? (
        <ListSkeleton rows={2} avatar={false} trailing label="Loading attachments" />
      ) : attachments.length === 0 ? (
        <EmptyState message="No attachments yet." />
      ) : (
        <div className="space-y-2">
          {attachments.map((attachment) => (
            <div
              key={attachment.id}
              className="flex items-center justify-between gap-2 rounded-control border border-border-base px-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-2">
                <Paperclip size={14} className="shrink-0 text-on-surface-variant" />
                <div className="min-w-0">
                  <p className="truncate text-sm text-on-surface">{attachment.fileName}</p>
                  <p className="text-xs text-on-surface-variant">
                    {formatBytes(attachment.fileSize)} · {personName(attachment.uploader)} ·{' '}
                    {formatDate(attachment.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <a
                  href={`${api.defaults.baseURL}/attachments/${attachment.id}/download`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-control p-1.5 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                  aria-label="Download"
                >
                  <Download size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => deleteAttachmentMutation.mutate(attachment.id)}
                  className="rounded-control p-1.5 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                  aria-label="Delete attachment"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (!file) return
          const tooLarge = uploadSizeError(file)
          if (tooLarge) toast.error(tooLarge)
          else uploadMutation.mutate(file)
        }}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploadMutation.isPending}
        className="mt-2 flex items-center gap-1.5 rounded-control border border-dashed border-border-base px-3 py-2 text-xs font-semibold text-on-surface-variant transition hover:border-primary hover:text-primary disabled:opacity-60"
      >
        <Paperclip size={14} />
        {uploadMutation.isPending ? 'Uploading...' : `Upload file (max ${MAX_UPLOAD_LABEL})`}
      </button>
    </div>
  )
}

export default TaskAttachments
