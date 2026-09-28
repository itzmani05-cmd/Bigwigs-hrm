import { MoreVertical, Pin, Plus, StickyNote as StickyNoteIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '../ui/Modal'

interface StickyNoteData {
  id: string
  title: string
  text: string
  color: NoteColor
  pinned: boolean
  archived: boolean
  updatedAt: number
}

type NoteColor = 'yellow' | 'blue' | 'green' | 'purple' | 'orange'

// There is no backend concept of sticky notes (no API, no DB model) — this is
// a per-browser personal scratchpad, same pattern as the workspace panel's
// favourites and the projects page's view-mode preference.
const STORAGE_KEY = 'bigwigs-sticky-notes'

const NOTE_COLORS: Record<NoteColor, string> = {
  yellow: 'bg-warning',
  blue: 'bg-info',
  green: 'bg-success',
  purple: 'bg-secondary',
  orange: 'bg-tertiary-container',
}

const DEFAULT_NOTES: StickyNoteData[] = [
  {
    id: 'seed-1',
    title: 'Team Meeting',
    text: 'Discuss project timeline with PM.',
    color: 'yellow',
    pinned: false,
    archived: false,
    updatedAt: 5,
  },
  {
    id: 'seed-2',
    title: 'API Development',
    text: 'Finish authentication module.',
    color: 'blue',
    pinned: false,
    archived: false,
    updatedAt: 4,
  },
  {
    id: 'seed-3',
    title: 'Submit Report',
    text: 'Complete monthly work report.',
    color: 'green',
    pinned: false,
    archived: false,
    updatedAt: 3,
  },
  {
    id: 'seed-4',
    title: 'Project Ideas',
    text: 'Improve the dashboard UI.',
    color: 'purple',
    pinned: false,
    archived: false,
    updatedAt: 2,
  },
  {
    id: 'seed-5',
    title: 'Client Follow-up',
    text: 'Share the updated document.',
    color: 'orange',
    pinned: false,
    archived: false,
    updatedAt: 1,
  },
]

const loadNotes = (): StickyNoteData[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StickyNoteData[]) : DEFAULT_NOTES
  } catch {
    return DEFAULT_NOTES
  }
}

const saveNotes = (notes: StickyNoteData[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch {
    // ignore write failures (private browsing, storage disabled, etc.)
  }
}

const sortNotes = (notes: StickyNoteData[]) =>
  [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt)

interface NoteEditorState {
  id: string | null
  title: string
  text: string
  color: NoteColor
  pinned: boolean
}

const blankEditor = (): NoteEditorState => ({ id: null, title: '', text: '', color: 'yellow', pinned: false })

const StickyNotesPopover = () => {
  const [open, setOpen] = useState(false)
  const [notes, setNotes] = useState<StickyNoteData[]>(loadNotes)
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null)
  const [editor, setEditor] = useState<NoteEditorState | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<StickyNoteData | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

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

  const updateNotes = (next: StickyNoteData[]) => {
    setNotes(next)
    saveNotes(next)
  }

  const visibleNotes = sortNotes(notes.filter((note) => !note.archived))

  const openCreate = () => {
    setMenuOpenId(null)
    setEditor(blankEditor())
  }

  const openEdit = (note: StickyNoteData) => {
    setMenuOpenId(null)
    setEditor({ id: note.id, title: note.title, text: note.text, color: note.color, pinned: note.pinned })
  }

  const togglePin = (id: string) => {
    updateNotes(notes.map((note) => (note.id === id ? { ...note, pinned: !note.pinned } : note)))
    setMenuOpenId(null)
  }

  const archiveNote = (id: string) => {
    updateNotes(notes.map((note) => (note.id === id ? { ...note, archived: true } : note)))
    setMenuOpenId(null)
  }

  const requestDelete = (note: StickyNoteData) => {
    setMenuOpenId(null)
    setDeleteTarget(note)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    updateNotes(notes.filter((note) => note.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  const saveEditor = () => {
    if (!editor) return
    const title = editor.title.trim()
    if (!title) return

    if (editor.id) {
      updateNotes(
        notes.map((note) =>
          note.id === editor.id
            ? { ...note, title, text: editor.text.trim(), color: editor.color, pinned: editor.pinned, updatedAt: Date.now() }
            : note,
        ),
      )
    } else {
      updateNotes([
        ...notes,
        {
          id: crypto.randomUUID(),
          title,
          text: editor.text.trim(),
          color: editor.color,
          pinned: editor.pinned,
          archived: false,
          updatedAt: Date.now(),
        },
      ])
    }
    setEditor(null)
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="hidden h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 sm:flex"
        aria-label="Sticky notes"
        title="Sticky notes"
        aria-expanded={open}
      >
        <StickyNoteIcon size={18} strokeWidth={1.75} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full z-20 mt-1.5 flex max-h-[calc(var(--app-vh)*80)] w-[min(22rem,calc(var(--app-vw)*90))] flex-col overflow-hidden rounded-lg border border-border-base bg-surface-container-lowest shadow-lg"
          role="dialog"
          aria-label="Sticky notes"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-border-base px-3.5 py-2.5">
            <h3 className="text-sm font-semibold text-on-surface">Sticky Notes</h3>
            <button
              type="button"
              onClick={openCreate}
              aria-label="New note"
              title="New note"
              className="flex h-6 w-6 items-center justify-center rounded-md text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="flex-1 divide-y divide-border-base overflow-y-auto">
            {visibleNotes.length === 0 ? (
              <p className="px-3.5 py-6 text-center text-xs text-on-surface-variant">No sticky notes yet.</p>
            ) : (
              visibleNotes.map((note) => (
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
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${NOTE_COLORS[note.color]}`} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-semibold text-on-surface">{note.title}</p>
                      {note.pinned && <Pin size={11} className="shrink-0 fill-current text-on-surface-variant" />}
                    </div>
                    {note.text && <p className="mt-0.5 truncate text-xs text-on-surface-variant">{note.text}</p>}
                  </div>
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        setMenuOpenId((current) => (current === note.id ? null : note.id))
                      }}
                      aria-label="Note actions"
                      className="flex h-6 w-6 items-center justify-center rounded-md text-on-surface-variant opacity-0 transition hover:bg-surface-container-high hover:text-on-surface group-hover:opacity-100 aria-expanded:opacity-100"
                      aria-expanded={menuOpenId === note.id}
                    >
                      <MoreVertical size={14} />
                    </button>
                    {menuOpenId === note.id && (
                      <div
                        onClick={(event) => event.stopPropagation()}
                        className="absolute right-0 top-full z-30 mt-1 w-32 rounded-lg border border-border-base bg-surface py-1 shadow-lg"
                      >
                        <button
                          type="button"
                          onClick={() => openEdit(note)}
                          className="flex w-full items-center px-3 py-1.5 text-left text-xs text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePin(note.id)}
                          className="flex w-full items-center px-3 py-1.5 text-left text-xs text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
                        >
                          {note.pinned ? 'Unpin' : 'Pin'}
                        </button>
                        <button
                          type="button"
                          onClick={() => archiveNote(note.id)}
                          className="flex w-full items-center px-3 py-1.5 text-left text-xs text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
                        >
                          Archive
                        </button>
                        <button
                          type="button"
                          onClick={() => requestDelete(note)}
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

          <button
            type="button"
            onClick={() => {
              setOpen(false)
              toast('Full Sticky Notes page is coming soon.')
            }}
            className="shrink-0 border-t border-border-base px-3.5 py-2.5 text-center text-xs font-semibold text-primary transition hover:bg-surface-container-low"
          >
            View All Notes
          </button>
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
                onChange={(event) => setEditor({ ...editor, title: event.target.value })}
                autoFocus
                className="w-full rounded-lg border border-border-base bg-surface px-3 py-1.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="sticky-note-text" className="mb-1 block text-xs font-semibold text-on-surface-variant">
                Note
              </label>
              <textarea
                id="sticky-note-text"
                value={editor.text}
                onChange={(event) => setEditor({ ...editor, text: event.target.value })}
                rows={3}
                className="w-full resize-none rounded-lg border border-border-base bg-surface px-3 py-1.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <span className="mb-1 block text-xs font-semibold text-on-surface-variant">Color</span>
              <div className="flex items-center gap-2">
                {(Object.keys(NOTE_COLORS) as NoteColor[]).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setEditor({ ...editor, color })}
                    aria-label={color}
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
                checked={editor.pinned}
                onChange={(event) => setEditor({ ...editor, pinned: event.target.checked })}
                className="h-4 w-4 rounded-sm border-border-base text-primary focus:ring-primary"
              />
              Pin this note
            </label>
            <div className="mt-1 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditor(null)}
                className="rounded-lg px-3.5 py-1.5 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveEditor}
                disabled={!editor.title.trim()}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-surface-tint disabled:opacity-60"
              >
                Save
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
                className="rounded-lg px-3.5 py-1.5 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="rounded-lg border border-danger/30 bg-danger/10 px-3.5 py-1.5 text-sm font-semibold text-danger-text transition hover:bg-danger/20"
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
