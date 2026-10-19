import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { toastApiError } from '../../lib/api'
import {
  MAX_POLICY_LABEL,
  POLICY_FILE_ACCEPT,
  POLICY_FILE_LABEL,
  createPolicy,
  fetchPolicyCategories,
  policyFileError,
  updatePolicy,
  type Policy,
} from '../../lib/policiesApi'
import { Modal } from '../ui/Modal'

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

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
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema(isEdit)),
    defaultValues: {
      title: policy?.title ?? '',
      category: policy?.category ?? '',
      description: policy?.description ?? '',
    },
  })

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
    <Modal title={isEdit ? 'Edit policy' : 'Upload policy'} onClose={onClose} widthClassName="max-w-xl">
      <form className="space-y-4 overflow-y-auto p-5" onSubmit={handleSubmit((values) => save.mutate(values))} noValidate>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-on-surface">Title</span>
          <input className={inputClass} placeholder="e.g. Leave policy 2026" {...register('title')} />
          {errors.title && <span className="mt-1 block text-xs text-danger-text">{errors.title.message}</span>}
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-on-surface">Category</span>
          <input
            className={inputClass}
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
          <span className="mb-1 block text-xs font-semibold text-on-surface">
            Description <span className="font-normal text-on-surface-variant">(optional)</span>
          </span>
          <textarea
            rows={3}
            className={inputClass}
            placeholder="What this policy covers and who it applies to"
            {...register('description')}
          />
          {errors.description && <span className="mt-1 block text-xs text-danger-text">{errors.description.message}</span>}
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-on-surface">
            {isEdit ? 'Replace file' : 'File'}{' '}
            <span className="font-normal text-on-surface-variant">
              ({POLICY_FILE_LABEL}, max {MAX_POLICY_LABEL})
            </span>
          </span>
          <input
            type="file"
            accept={POLICY_FILE_ACCEPT}
            className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-primary`}
            {...register('file')}
          />
          {isEdit && !errors.file && (
            <span className="mt-1 block text-xs text-on-surface-variant">
              Current file: {policy?.fileName}. Leave empty to keep it.
            </span>
          )}
          {errors.file && <span className="mt-1 block text-xs text-danger-text">{errors.file.message}</span>}
        </label>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={save.isPending}
            aria-busy={save.isPending}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
          >
            {save.isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Upload'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default PolicyFormModal
