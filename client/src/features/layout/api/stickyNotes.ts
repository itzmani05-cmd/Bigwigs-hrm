import { api } from '@/shared/api/client'

export type StickyNoteColor = 'YELLOW' | 'BLUE' | 'GREEN' | 'PURPLE' | 'ORANGE'

export interface StickyNote {
  id: string
  title: string
  body: string
  color: StickyNoteColor
  isPinned: boolean
  isArchived: boolean
  createdAt: string
  updatedAt: string
}

export interface StickyNoteList {
  notes: StickyNote[]
  archivedCount: number
}

export interface StickyNoteInput {
  title?: string
  body?: string
  color?: StickyNoteColor
  isPinned?: boolean
  isArchived?: boolean
}

export const STICKY_NOTES_KEY = ['sticky-notes'] as const

export const fetchStickyNotes = (archived: boolean) =>
  api.get<StickyNoteList>('/sticky-notes', { params: { archived } }).then((res) => res.data)

export const createStickyNote = (input: StickyNoteInput & { title: string }) =>
  api.post<StickyNote>('/sticky-notes', input).then((res) => res.data)

export const updateStickyNote = (id: string, input: StickyNoteInput) =>
  api.patch<StickyNote>(`/sticky-notes/${id}`, input).then((res) => res.data)

export const deleteStickyNote = (id: string) => api.delete(`/sticky-notes/${id}`)

export const importStickyNotes = (notes: Array<StickyNoteInput & { title: string }>) =>
  api.post<{ imported: number }>('/sticky-notes/import', { notes }).then((res) => res.data)

const LEGACY_STORAGE_KEY = 'bigwigs-sticky-notes'
const LEGACY_COLORS: Record<string, StickyNoteColor> = {
  yellow: 'YELLOW',
  blue: 'BLUE',
  green: 'GREEN',
  purple: 'PURPLE',
  orange: 'ORANGE',
}

interface LegacyNote {
  id?: string
  title?: string
  text?: string
  color?: string
  pinned?: boolean
  archived?: boolean
}

export const readLegacyNotes = (): Array<StickyNoteInput & { title: string }> | null => {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as LegacyNote[]
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((note) => !note.id?.startsWith('seed-') && note.title?.trim())
      .slice(0, 100)
      .map((note) => ({
        title: note.title!.trim().slice(0, 150),
        body: (note.text ?? '').trim().slice(0, 5000),
        color: LEGACY_COLORS[note.color ?? ''] ?? 'YELLOW',
        isPinned: Boolean(note.pinned),
        isArchived: Boolean(note.archived),
      }))
  } catch {
    return []
  }
}

export const clearLegacyNotes = () => {
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY)
  } catch {
    return
  }
}
