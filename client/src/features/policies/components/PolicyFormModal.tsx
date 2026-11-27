import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FileText, UploadCloud } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { toastApiError } from '@/shared/api/client'
import {
  MAX_POLICY_LABEL,
  POLICY_FILE_ACCEPT,
  POLICY_FILE_LABEL,
  createPolicy,
  fetchPolicyCategories,
  policyFileError,
  updatePolicy,
  type Policy,
} from '@/features/policies/api/policies'
import { Modal } from '@/shared/components/ui/Modal'
import { inputClass } from '@/shared/components/ui/formStyles'

const schema = (isEdit: boolean) =>
  z.object({
    title: z.string().trim().min(1, 'Title is required').max(200, 'Title must be 200 characters or fewer'),
    category: z.string().trim().min(1, 'Category is required').max(100, 'Category must be 100 characters or fewer'),
    description: z.string().trim().max(1000, 'Description must be 1000 characters or fewer'),
    file: z.custom<FileList>().superRefine((files, ctx) => {
      const file = files?.[0]
      if (!file) {
        if (!isEdit) ctx.addIssue({ code: 'custom', message: 'Choose a file to upload' })
        return
      }
      const problem = policyFileError(file)
      if (problem) ctx.addIssue({ code: 'custom', message: problem })
    }),
  })

type FormValues = z.infer<ReturnType<typeof schema>>

interface PolicyFormModalProps {
  /** The policy being edited, or nothing to add a new one. */
  policy?: Policy
  onClose: () => void
}

/** Add a policy document, or edit one (details, and optionally a replacement file). */
const PolicyFormModal = ({ policy, onClose }: PolicyFormModalProps) => {
  const queryClient = useQueryClient()
  const isEdit = Boolean(policy)

  const { data: categories = [] } = useQuery({ queryKey: ['policy-categories'], queryFn: fetchPolicyCategories })

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema(isEdit)),
    defaultValues: {
      title: policy?.title ?? '',
      category: policy?.category ?? '',
      description: policy?.description ?? '',
    },
  })

  const picked = watch('file')?.[0]

  const save = useMutation({
    mutationFn: (values: FormValues) => {
      const input = {
        title: values.title,
        category: values.category,
        description: values.description,
        file: values.file?.[0],
      }
      return policy ? updatePolicy(policy.id, input) : createPolicy(input)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['policies'] })
      queryClient.invalidateQueries({ queryKey: ['policy-categories'] })
      toast.success(isEdit ? 'Policy updated' : 'Policy uploaded')
      onClose()
    },
    onError: (error) => toastApiError(error, isEdit ? 'Could not update the policy.' : 'Could not upload the policy.'),
  })

  return (
    <Modal
      title={isEdit ? 'Edit policy' : 'Upload policy'}
      subtitle={isEdit ? 'Change the details, or replace the document.' : 'Add a document everyone can read.'}
      onClose={onClose}
      widthClassName="max-w-xl"
    >
      <form className="space-y-5" onSubmit={handleSubmit((values) => save.mutate(values))} noValidate>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-on-surface">Title</span>
          <input
            className={`${inputClass} h-11 rounded-[12px]`}
            placeholder="e.g. Leave policy 2026"
            {...register('title')}
          />
          {errors.title && <span className="mt-1 block text-xs text-danger-text">{errors.title.message}</span>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-on-surface">Category</span>
          <input
            className={`${inputClass} h-11 rounded-[12px]`}
            list="policy-category-options"
            placeholder="Pick one or type your own"
            autoComplete="off"
            {...register('category')}
          />
          <datalist id="policy-category-options">
            {categories.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
          {errors.category && <span className="mt-1 block text-xs text-danger-text">{errors.category.message}</span>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-on-surface">
            Description <span className="font-normal text-on-surface-variant">(optional)</span>
          </span>
          <textarea
            rows={3}
            className={`${inputClass} rounded-[12px]`}
            placeholder="What this policy covers and who it applies to"
            {...register('description')}
          />
          {errors.description && (
            <span className="mt-1 block text-xs text-danger-text">{errors.description.message}</span>
          )}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-on-surface">
            {isEdit ? 'Replace file' : 'File'}{' '}
            <span className="font-normal text-on-surface-variant">
              ({POLICY_FILE_LABEL}, max {MAX_POLICY_LABEL})
            </span>
          </span>
          <span className="flex cursor-pointer flex-col items-center gap-1 rounded-[12px] border border-dashed border-outline bg-page/50 px-4 py-6 text-center transition hover:border-accent hover:bg-accent-tint-2">
            {picked ? (
              <FileText size={24} className="text-accent" aria-hidden="true" />
            ) : (
              <UploadCloud size={24} className="text-accent" aria-hidden="true" />
            )}
            <span className="text-sm font-semibold text-on-surface">
              {picked ? picked.name : isEdit ? 'Click to choose a replacement' : 'Click to choose a file'}
            </span>
            <span className="text-xs text-on-surface-variant">
              {picked
                ? `${(picked.size / 1024 / 1024).toFixed(picked.size > 1024 * 1024 ? 1 : 2)} MB`
                : isEdit && policy?.fileName
                  ? `Current file: ${policy.fileName}`
                  : 'Drag and drop works too'}
            </span>
            <input type="file" accept={POLICY_FILE_ACCEPT} className="sr-only" {...register('file')} />
          </span>
          {isEdit && !errors.file && (
            <span className="mt-1 block text-xs text-on-surface-variant">
              Current file: {policy?.fileName}. Leave empty to keep it.
            </span>
          )}
          {errors.file && <span className="mt-1 block text-xs text-danger-text">{errors.file.message}</span>}
        </label>

        <div className="flex justify-end gap-2 border-t border-border-base pt-4">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-full px-5 text-sm font-semibold text-on-surface-variant hover:bg-page"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={save.isPending}
            aria-busy={save.isPending}
            className="h-11 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent hover:bg-accent-hover disabled:opacity-50"
          >
            {save.isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Upload'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default PolicyFormModal
