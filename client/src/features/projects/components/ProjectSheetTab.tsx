import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import SpreadsheetEditor from '@/features/spreadsheet/components/SpreadsheetEditor'
import { ErrorState } from '@/shared/components/ui/States'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { api, getApiErrorMessage } from '@/shared/api/client'

interface ProjectSheet {
  data: unknown | null
  /** 0 when the project has no sheet yet. */
  version: number
  updatedAt: string | null
  updatedByName: string | null
  canEdit: boolean
}

const fetchSheet = async (projectId: string) => (await api.get<ProjectSheet>(`/projects/${projectId}/sheet`)).data

/** Sheets that were kept only in the browser before the sheet was shared on the server. */
const legacyKey = (projectId: string) => `project-sheet:${projectId}`
const readLegacy = (projectId: string) => {
  try {
    const raw = localStorage.getItem(legacyKey(projectId))
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

type SaveState = 'idle' | 'saving' | 'saved' | 'error'

/**
 * One sheet per project, shared by everyone on it and stored on the server. Edits save
 * automatically. Saving is checked against a version number, so if two people edit at the same
 * time the second save is refused and that person is asked to reload instead of overwriting.
 * Viewers can open the sheet but not change it.
 */
const ProjectSheetTab = ({ projectId }: { projectId: string }) => {
  const sheetKey = ['project-sheet', projectId]
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: sheetKey,
    queryFn: () => fetchSheet(projectId),
    // Notice other people's saves without a manual refresh.
    refetchInterval: 30_000,
  })

  // The copy the editor was opened with; the editor only reloads when the person asks.
  const [base, setBase] = useState<{
    data: unknown | null
    version: number
    canEdit: boolean
    generation: number
  } | null>(null)
  const versionRef = useRef(0)
  const chainRef = useRef<Promise<void>>(Promise.resolve())
  const discardRef = useRef(false)
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [conflict, setConflict] = useState(false)

  // First load: open the server's copy (or, once, a sheet this browser kept before sheets were shared).
  useEffect(() => {
    if (!data || base) return
    const legacy = data.version === 0 && data.canEdit ? readLegacy(projectId) : null
    versionRef.current = data.version
    setBase({ data: data.data ?? legacy, version: data.version, canEdit: data.canEdit, generation: 0 })
    if (legacy) {
      // Move it to the server right away so teammates see it, then forget the browser copy.
      void save(legacy, () => {
        try {
          localStorage.removeItem(legacyKey(projectId))
        } catch {
          // nothing to clean up
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, base])

  function save(snapshot: unknown, onSaved?: () => void) {
    // One save at a time, in order, so each one starts from the version the last one produced.
    chainRef.current = chainRef.current.then(async () => {
      if (conflictRef.current) return
      setSaveState('saving')
      try {
        const { data: result } = await api.put<{ version: number }>(`/projects/${projectId}/sheet`, {
          baseVersion: versionRef.current,
          data: snapshot,
        })
        versionRef.current = result.version
        setSaveState('saved')
        onSaved?.()
      } catch (err) {
        if ((err as { response?: { status?: number } }).response?.status === 409) {
          conflictRef.current = true
          setConflict(true)
          setSaveState('error')
        } else {
          setSaveState('error')
          toast.error(getApiErrorMessage(err, 'Could not save the sheet.'))
        }
      }
    })
  }
  const conflictRef = useRef(false)

  const handleChange = (snapshot: unknown) => {
    if (discardRef.current) return
    save(snapshot)
  }

  const reload = async () => {
    // Anything typed since the last successful save is dropped in favour of the shared copy.
    discardRef.current = true
    const fresh = (await refetch()).data
    if (!fresh) {
      discardRef.current = false
      return
    }
    versionRef.current = fresh.version
    conflictRef.current = false
    setConflict(false)
    setSaveState('idle')
    setBase((current) => ({
      data: fresh.data,
      version: fresh.version,
      canEdit: fresh.canEdit,
      generation: (current?.generation ?? 0) + 1,
    }))
  }
  // The new editor has mounted: edits count again.
  useEffect(() => {
    discardRef.current = false
  }, [base?.generation])

  if (isLoading || (data && !base)) {
    return <Skeleton className="h-[calc(var(--app-vh)*100-20rem)] min-h-[28rem] w-full rounded-surface" />
  }
  if (error || !data || !base) {
    return <ErrorState message={getApiErrorMessage(error, 'Could not load the project sheet.')} />
  }

  const changedByOthers = !conflict && data.version > versionRef.current
  const statusText =
    saveState === 'saving'
      ? 'Saving…'
      : saveState === 'saved'
        ? 'All changes saved'
        : saveState === 'error' && !conflict
          ? 'Not saved'
          : data.updatedAt
            ? `Last saved ${new Date(data.updatedAt).toLocaleString()}${data.updatedByName ? ` by ${data.updatedByName}` : ''}`
            : 'Not saved yet'

  return (
    <div className="flex h-[calc(var(--app-vh)*100-20rem)] min-h-[28rem] resize-y flex-col gap-2 overflow-hidden pb-2">
      {(conflict || changedByOthers) && (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-3 rounded-control border border-warning/40 bg-warning/10 px-3 py-2 text-sm text-warning-text"
        >
          <AlertTriangle size={16} className="shrink-0" aria-hidden="true" />
          <span className="flex-1">
            {conflict
              ? 'Someone else changed this sheet, so your latest edits were not saved. Reload to get their version.'
              : `${data.updatedByName ?? 'A teammate'} updated this sheet. Reload to see the changes.`}
          </span>
          <button
            type="button"
            onClick={() => void reload()}
            className="flex items-center gap-1.5 rounded-control border border-warning/50 px-3 py-1 text-xs font-semibold hover:bg-warning/10"
          >
            <RefreshCw size={14} />
            Reload
          </button>
        </div>
      )}
      <SpreadsheetEditor
        key={base.generation}
        className="flex-1"
        initialData={base.data}
        readOnly={!base.canEdit}
        onChange={base.canEdit ? handleChange : undefined}
      />
      <p className="text-sm text-on-surface-variant">
        {base.canEdit
          ? `Shared with everyone on this project. ${statusText}.`
          : `You can view this sheet but not edit it (view-only access). ${statusText}.`}
      </p>
    </div>
  )
}

export default ProjectSheetTab
