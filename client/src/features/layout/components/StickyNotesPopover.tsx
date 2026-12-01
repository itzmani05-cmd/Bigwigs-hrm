import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, MoreVertical, Pin, Plus, StickyNote as StickyNoteIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  clearLegacyNotes,
  createStickyNote,
  deleteStickyNote,
  fetchStickyNotes,
  importStickyNotes,
  readLegacyNotes,
  STICKY_NOTES_KEY,
  updateStickyNote,
  type StickyNote,
  type StickyNoteColor,
  type StickyNoteInput,
} from '@/features/layout/api/stickyNotes'
import { Modal } from '@/shared/components/ui/Modal'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'

const NOTE_COLORS: Record<StickyNoteColor, string> = {
  YELLOW: 'bg-warning',
  BLUE: 'bg-info',
  GREEN: 'bg-success',
  PURPLE: 'bg-secondary',
  ORANGE: 'bg-tertiary-container',
}

const MAX_BODY = 5000

interface NoteEditorState {
  id: string | null
  title: string
  body: string
  color: StickyNoteColor
  isPinned: boolean
}

const blankEditor = (): NoteEditorState => ({ id: null, title: '', body: '', color: 'YELLOW', isPinned: false })

const menuItemClass =
  'flex w-full items-center px-3 py-1.5 text-left text-xs text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface'

const StickyNotesPopover = () => {
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [showArchived, setShowArchived] = useState(false)
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null)
  const [editor, setEditor] = useState<NoteEditorState | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<StickyNote | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const importStarted = useRef(false)

  const { data, isLoading, error } = useQuery({
    queryKey: [...STICKY_NOTES_KEY, showArchived],
    queryFn: () => fetchStickyNotes(showArchived),
    enabled: open,
  })

  useEffect(() => {
    if (!open || importStarted.current) return
    importStarted.current = true
    const legacy = readLegacyNotes()
    if (legacy === null) return
    if (legacy.length === 0) {
      clearLegacyNotes()
      return
    }
    importStickyNotes(legacy)
      .then(({ imported }) => {
        clearLegacyNotes()
        queryClient.invalidateQueries({ queryKey: STICKY_NOTES_KEY })
        toast.success(`Moved ${imported} note${imported === 1 ? '' : 's'} from this browser to your account`)
      })
      .catch((err) => toastApiError(err, 'Could not move your saved notes to your account.'))
  }, [open, queryClient])

  useEffect(() => {
    if (!open) return
    const onClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
        setMenuOpenId(null)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  const refresh = () => queryClient.invalidateQueries({ queryKey: STICKY_NOTES_KEY })

  const saveMutation = useMutation({
    mutationFn: (state: NoteEditorState) => {
      const input = { title: state.title.trim(), body: state.body.trim(), color: state.color, isPinned: state.isPinned }
      return state.id ? updateStickyNote(state.id, input) : createStickyNote(input)
    },
    onSuccess: () => {
      refresh()
      setEditor(null)
    },
    onError: (err) => toastApiError(err, 'Could not save the note.'),
  })

  const changeMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: StickyNoteInput }) => updateStickyNote(id, input),
    onSuccess: (note, { input }) => {
      refresh()
      if (input.isArchived !== undefined)
        toast.success(input.isArchived ? `Archived "${note.title}"` : `Restored "${note.title}"`)
    },
    onError: (err) => toastApiError(err, 'Could not update the note.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteStickyNote(id),
    onSuccess: () => {
      refresh()
      setDeleteTarget(null)
    },
    onError: (err) => toastApiError(err, 'Could not delete the note.'),
  })

  const change = (note: StickyNote, input: StickyNoteInput) => {
    setMenuOpenId(null)
    changeMutation.mutate({ id: note.id, input })
  }

  const openEdit = (note: StickyNote) => {
    setMenuOpenId(null)
    setEditor({ id: note.id, title: note.title, body: note.body, color: note.color, isPinned: note.isPinned })
  }

  const notes = data?.notes ?? []
  const archivedCount = data?.archivedCount ?? 0

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="app-icon-btn hidden h-10 w-10 items-center justify-center rounded-full border border-border-base bg-header text-on-surface transition-colors hover:bg-page active:scale-95 focus-visible:border-sidebar-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active sm:flex"
        aria-label="Sticky notes"
        title="Sticky notes"
        aria-expanded={open}
      >
        <StickyNoteIcon size={18} strokeWidth={1.8} />
      </button>

      {open && (
        <div
          className="menu-pop absolute right-0 top-full z-20 mt-1.5 flex max-h-[calc(var(--app-vh)*80)] w-[min(22rem,calc(var(--app-vw)*90))] flex-col overflow-hidden rounded-control border border-border-base bg-surface-container-lowest shadow-lg"
          role="dialog"
          aria-label="Sticky notes"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-border-base px-3.5 py-2.5">
            <div className="flex items-center gap-1.5">
              {showArchived && (
                <button
                  type="button"
                  onClick={() => setShowArchived(false)}
                  aria-label="Back to notes"
                  className="flex h-6 w-6 items-center justify-center rounded-control text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
                >
                  <ArrowLeft size={15} />
                </button>
              )}
              <h3 className="text-sm font-semibold text-on-surface">
                {showArchived ? 'Archived Notes' : 'Sticky Notes'}
              </h3>
            </div>
            {!showArchived && (
              <button
                type="button"
                onClick={() => {
                  setMenuOpenId(null)
                  setEditor(blankEditor())
                }}
                aria-label="New note"
                title="New note"
                className="flex h-6 w-6 items-center justify-center rounded-control text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
              >
                <Plus size={16} />
              </button>
            )}
          </div>

          <div className="flex-1 divide-y divide-border-base overflow-y-auto">
            {isLoading ? (
              <div className="px-3.5 py-3">
                <ListSkeleton rows={4} avatar={false} label="Loading notes" />
              </div>
            ) : error ? (
              <p className="px-3.5 py-6 text-center text-xs text-danger-text">
                {getApiErrorMessage(error, 'Could not load your notes.')}
              </p>
            ) : notes.length === 0 ? (
              <p className="px-3.5 py-6 text-center text-xs text-on-surface-variant">
                {showArchived ? 'No archived notes.' : 'No sticky notes yet. Use + to add one.'}
              </p>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openEdit(note)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') openEdit(note)
                  }}
                  className="group flex cursor-pointer items-start gap-2.5 px-3.5 py-2.5 transition hover:bg-surface-container-low"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${NOTE_COLORS[note.color]}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-semibold text-on-surface">{note.title}</p>
                      {note.isPinned && <Pin size={11} className="shrink-0 fill-current text-on-surface-variant" />}
                    </div>
                    {note.body && <p className="mt-0.5 truncate text-xs text-on-surface-variant">{note.body}</p>}
                  </div>
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        setMenuOpenId((current) => (current === note.id ? null : note.id))
                      }}
                      aria-label="Note actions"
                      className="flex h-6 w-6 items-center justify-center rounded-control text-on-surface-variant opacity-0 transition hover:bg-surface-container-high hover:text-on-surface group-hover:opacity-100 aria-expanded:opacity-100"
                      aria-expanded={menuOpenId === note.id}
                    >
                      <MoreVertical size={14} />
                    </button>
                    {menuOpenId === note.id && (
                      <div
                        onClick={(event) => event.stopPropagation()}
                        className="menu-pop absolute right-0 top-full z-30 mt-1 w-32 rounded-control border border-border-base bg-surface py-1 shadow-lg"
                      >
                        <button type="button" onClick={() => openEdit(note)} className={menuItemClass}>
                          Edit
                        </button>
                        {note.isArchived ? (
                          <button
                            type="button"
                            onClick={() => change(note, { isArchived: false })}
                            className={menuItemClass}
                          >
                            Restore
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => change(note, { isPinned: !note.isPinned })}
                              className={menuItemClass}
                            >
                              {note.isPinned ? 'Unpin' : 'Pin'}
                            </button>
                            <button
                              type="button"
                              onClick={() => change(note, { isArchived: true })}
                              className={menuItemClass}
                            >
                              Archive
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpenId(null)
                            setDeleteTarget(note)
                          }}
                          className="flex w-full items-center px-3 py-1.5 text-left text-xs text-danger-text transition hover:bg-danger/10"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {!showArchived && (
            <button
              type="button"
              onClick={() => setShowArchived(true)}
              disabled={archivedCount === 0}
              className="shrink-0 border-t border-border-base px-3.5 py-2.5 text-center text-xs font-semibold text-primary transition hover:bg-surface-container-low disabled:cursor-default disabled:text-on-surface-variant disabled:hover:bg-transparent"
            >
              {archivedCount === 0 ? 'No archived notes' : `Archived notes (${archivedCount})`}
            </button>
          )}
        </div>
      )}

      {editor && (
        <Modal title={editor.id ? 'Edit note' : 'New note'} onClose={() => setEditor(null)} widthClassName="max-w-sm">
          <div className="flex flex-col gap-3">
            <div>
              <label htmlFor="sticky-note-title" className="mb-1 block text-xs font-semibold text-on-surface-variant">
                Title
              </label>
              <input
                id="sticky-note-title"
                type="text"
                value={editor.title}
                maxLength={150}
                onChange={(event) => setEditor({ ...editor, title: event.target.value })}
                autoFocus
                className="w-full rounded-control border border-border-base bg-surface px-3 py-1.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="sticky-note-text" className="mb-1 block text-xs font-semibold text-on-surface-variant">
                Note
              </label>
              <textarea
                id="sticky-note-text"
                value={editor.body}
                maxLength={MAX_BODY}
                onChange={(event) => setEditor({ ...editor, body: event.target.value })}
                rows={4}
                className="w-full resize-none rounded-control border border-border-base bg-surface px-3 py-1.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <span className="mb-1 block text-xs font-semibold text-on-surface-variant">Color</span>
              <div className="flex items-center gap-2">
                {(Object.keys(NOTE_COLORS) as StickyNoteColor[]).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setEditor({ ...editor, color })}
                    aria-label={color.toLowerCase()}
                    className={`h-6 w-6 rounded-full ${NOTE_COLORS[color]} ${
                      editor.color === color ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-on-surface-variant">
              <input
                type="checkbox"
                checked={editor.isPinned}
                onChange={(event) => setEditor({ ...editor, isPinned: event.target.checked })}
                className="h-4 w-4 rounded-control border-border-base text-primary focus:ring-primary"
              />
              Pin this note
            </label>
            <div className="mt-1 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditor(null)}
                className="rounded-control px-3.5 py-1.5 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => saveMutation.mutate(editor)}
                disabled={!editor.title.trim() || saveMutation.isPending}
                className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
              >
                {saveMutation.isPending ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {deleteTarget && (
        <Modal title="Delete note" onClose={() => setDeleteTarget(null)} widthClassName="max-w-sm">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-on-surface-variant">
              Delete &quot;{deleteTarget.title}&quot;? This cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-control px-3.5 py-1.5 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => deleteMutation.mutate(deleteTarget.id)}
                disabled={deleteMutation.isPending}
                className="rounded-control border border-danger/30 bg-danger/10 px-3.5 py-1.5 text-sm font-semibold text-danger-text transition hover:bg-danger/20 disabled:opacity-60"
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default StickyNotesPopover
