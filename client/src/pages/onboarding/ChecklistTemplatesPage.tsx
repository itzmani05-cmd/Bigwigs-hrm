import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Card } from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { ErrorState } from '../../components/ui/States'
import Tabs from '../../components/ui/Tabs'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  ASSIGNEE_OPTIONS,
  fetchTemplates,
  saveTemplateItems,
  type ChecklistTemplate,
  type TemplateItem,
  type TemplateType,
} from '../../lib/checklistApi'

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const TYPE_TABS: Array<{ id: TemplateType; label: string }> = [
  { id: 'ONBOARDING', label: 'Onboarding' },
  { id: 'OFFBOARDING', label: 'Offboarding' },
]

const blankItem = (): TemplateItem => ({
  title: '',
  description: null,
  kind: 'MANUAL',
  autoCheckKey: null,
  assigneeRole: 'HR',
  dueOffsetDays: null,
  isRequired: true,
})

const move = <T,>(list: T[], from: number, to: number) => {
  const next = [...list]
  const [picked] = next.splice(from, 1)
  next.splice(to, 0, picked)
  return next
}

const TemplateEditor = ({
  template,
  autoChecks,
}: {
  template: ChecklistTemplate
  autoChecks: Array<{ key: string; label: string }>
}) => {
  const queryClient = useQueryClient()
  const [items, setItems] = useState<TemplateItem[]>(template.items)
  const dirty = JSON.stringify(items) !== JSON.stringify(template.items)

  // Pick up the saved list after a save or a refetch.
  const [itemsSource, setItemsSource] = useState(template)
  if (template !== itemsSource) {
    setItemsSource(template)
    setItems(template.items)
  }

  const save = useMutation({
    mutationFn: () => saveTemplateItems(template.id, items),
    onSuccess: (data) => {
      queryClient.setQueryData(['checklist-templates'], data)
      toast.success('Template saved. It applies to checklists started from now on.')
    },
    onError: (err) => toastApiError(err, 'Could not save the template.'),
  })

  const patch = (index: number, change: Partial<TemplateItem>) =>
    setItems((current) => current.map((item, i) => (i === index ? { ...item, ...change } : item)))
  const dueAnchor = template.type === 'ONBOARDING' ? 'joining' : 'last working day'
  const valid = items.length > 0 && items.every((item) => item.title.trim().length >= 2 && (item.kind === 'MANUAL' || item.autoCheckKey))

  return (
    <div className="space-y-4">
      <p className="text-sm text-on-surface-variant">
        Changes apply to checklists started from now on. Checklists already running keep the steps they began with.
      </p>

      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index}>
            <Card className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex shrink-0 flex-col">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => setItems((c) => move(c, index, index - 1))}
                    aria-label="Move up"
                    className="rounded p-1 text-on-surface-variant hover:bg-surface-container-low disabled:opacity-30"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={index === items.length - 1}
                    onClick={() => setItems((c) => move(c, index, index + 1))}
                    aria-label="Move down"
                    className="rounded p-1 text-on-surface-variant hover:bg-surface-container-low disabled:opacity-30"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>

                <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="sr-only" htmlFor={`title-${index}`}>
                      Step title
                    </label>
                    <input
                      id={`title-${index}`}
                      value={item.title}
                      maxLength={200}
                      placeholder="Step title"
                      onChange={(e) => patch(index, { title: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="sr-only" htmlFor={`desc-${index}`}>
                      Description
                    </label>
                    <input
                      id={`desc-${index}`}
                      value={item.description ?? ''}
                      maxLength={500}
                      placeholder="Description (optional)"
                      onChange={(e) => patch(index, { description: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-caption font-semibold text-on-surface-variant" htmlFor={`kind-${index}`}>
                      Completed by
                    </label>
                    <select
                      id={`kind-${index}`}
                      value={item.kind === 'AUTO' ? item.autoCheckKey ?? autoChecks[0]?.key : 'MANUAL'}
                      onChange={(e) =>
                        e.target.value === 'MANUAL'
                          ? patch(index, { kind: 'MANUAL', autoCheckKey: null })
                          : patch(index, { kind: 'AUTO', autoCheckKey: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="MANUAL">A person ticks it</option>
                      <optgroup label="System checks it when…">
                        {autoChecks.map((check) => (
                          <option key={check.key} value={check.key}>
                            {check.label}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-caption font-semibold text-on-surface-variant" htmlFor={`who-${index}`}>
                      Owner
                    </label>
                    <select
                      id={`who-${index}`}
                      value={item.assigneeRole ?? ''}
                      onChange={(e) => patch(index, { assigneeRole: (e.target.value || null) as TemplateItem['assigneeRole'] })}
                      className={inputClass}
                    >
                      <option value="">Nobody in particular</option>
                      {ASSIGNEE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-caption font-semibold text-on-surface-variant" htmlFor={`due-${index}`}>
                      Due (days from {dueAnchor})
                    </label>
                    <input
                      id={`due-${index}`}
                      type="number"
                      min={-365}
                      max={365}
                      value={item.dueOffsetDays ?? ''}
                      placeholder="No due date"
                      onChange={(e) => patch(index, { dueOffsetDays: e.target.value === '' ? null : Number(e.target.value) })}
                      className={inputClass}
                    />
                  </div>

                  <label className="flex items-center gap-2 self-end pb-2 text-sm text-on-surface">
                    <input
                      type="checkbox"
                      checked={item.isRequired}
                      onChange={(e) => patch(index, { isRequired: e.target.checked })}
                    />
                    Required to finish
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => setItems((c) => c.filter((_, i) => i !== index))}
                  aria-label="Remove step"
                  className="shrink-0 rounded-md p-1.5 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setItems((c) => [...c, blankItem()])}
          disabled={items.length >= 40}
          className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container-low disabled:opacity-50"
        >
          <Plus size={16} /> Add step
        </button>
        <button
          type="button"
          disabled={!dirty || !valid || save.isPending}
          onClick={() => save.mutate()}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
        >
          {save.isPending ? 'Saving…' : 'Save changes'}
        </button>
        {dirty && (
          <button
            type="button"
            onClick={() => setItems(template.items)}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Discard
          </button>
        )}
      </div>
    </div>
  )
}

const ChecklistTemplatesPage = () => {
  const [type, setType] = useState<TemplateType>('ONBOARDING')
  const { data, isLoading, error } = useQuery({ queryKey: ['checklist-templates'], queryFn: fetchTemplates })
  const template = data?.templates.find((item) => item.type === type)

  return (
    <div className="space-y-6">
      <PageHeader title="Checklist templates" subtitle="The steps every new joiner and leaver goes through." />
      <Tabs tabs={TYPE_TABS} value={type} onChange={setType} />

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load the templates.')} />
      ) : template && data ? (
        <TemplateEditor key={template.id} template={template} autoChecks={data.autoChecks} />
      ) : null}
    </div>
  )
}

export default ChecklistTemplatesPage
