import { useState } from 'react'
import ChatPanel from '../chat/ChatPanel'
import { useAuth } from '../../context/AuthContext'
import { appendProjectMessage, getProjectThread, newMessageId, type ChatMessage } from '../../lib/chatMockData'
import { profileName } from '../../lib/profileName'
import { projectLogoColor } from '../../lib/projectColor'
import type { Project } from '../../types/api'

/** The project's own conversation, shown as a tab on the project page. */
const ProjectChatTab = ({ project }: { project: Project }) => {
  const { profile } = useAuth()
  const currentUserId = profile?.user.id ?? 'me'
  const [messages, setMessages] = useState<ChatMessage[]>(() => getProjectThread(project.id))

  const send = (text: string) =>
    setMessages(
      appendProjectMessage(project.id, {
        id: newMessageId(),
        authorId: currentUserId,
        authorName: profileName(profile) || 'You',
        text,
        sentAt: new Date().toISOString(),
      }),
    )

  const members = project._count.members

  return (
    // Fixed height so only the message list scrolls, not the page.
    <div className="flex h-[calc(var(--app-vh)*100-18rem)] min-h-[28rem] flex-col">
      <ChatPanel
        title={`${project.name} chat`}
        subtitle={`${members} member${members === 1 ? '' : 's'} · only project members can see this`}
        leading={
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${projectLogoColor(project.id)}`}
          >
            {project.name.charAt(0).toUpperCase()}
          </span>
        }
        messages={messages}
        currentUserId={currentUserId}
        onSend={send}
        placeholder={`Message ${project.name}…`}
        emptyHint="Say hello to the team — share updates, questions and blockers here."
      />
    </div>
  )
}

export default ProjectChatTab
