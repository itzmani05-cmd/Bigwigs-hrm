// Chat is UI-only for now: there is no chat API or table yet, so messages
// live in page state (lost on reload) and the company channel starts with
// these sample messages. Replace with real queries once the backend lands.

export interface ChatMessage {
  id: string
  authorId: string
  authorName: string
  text: string
  /** ISO timestamp */
  sentAt: string
}

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()

export const SAMPLE_COMPANY_MESSAGES: ChatMessage[] = [
  {
    id: 'c-1',
    authorId: 'sample-hr',
    authorName: 'HR Team',
    text: 'Good morning everyone! A reminder that the office will be closed on 2 Oct for Gandhi Jayanti.',
    sentAt: minutesAgo(26 * 60),
  },
  {
    id: 'c-2',
    authorId: 'sample-1',
    authorName: 'Priya Raman',
    text: 'Thanks for the heads-up!',
    sentAt: minutesAgo(26 * 60 - 4),
  },
  {
    id: 'c-3',
    authorId: 'sample-2',
    authorName: 'Arjun Mehta',
    text: 'Is the Festive Potluck on the 16th still on? 🎉',
    sentAt: minutesAgo(90),
  },
  {
    id: 'c-4',
    authorId: 'sample-hr',
    authorName: 'HR Team',
    text: 'Yes! 16 Oct, 1 PM in the cafeteria. Sign-up sheet goes out tomorrow.',
    sentAt: minutesAgo(84),
  },
  {
    id: 'c-5',
    authorId: 'sample-hr',
    authorName: 'HR Team',
    text: 'Please bring one dish each — veg and non-veg labels will be provided.',
    sentAt: minutesAgo(83),
  },
]

export const newMessageId = () => `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

// Project threads are kept for the browser session (module scope), so switching
// tabs or projects doesn't wipe them. Lost on reload until the chat API exists.
const projectThreads = new Map<string, ChatMessage[]>()

export const getProjectThread = (projectId: string) => projectThreads.get(projectId) ?? []

export const appendProjectMessage = (projectId: string, message: ChatMessage) => {
  const next = [...getProjectThread(projectId), message]
  projectThreads.set(projectId, next)
  return next
}
