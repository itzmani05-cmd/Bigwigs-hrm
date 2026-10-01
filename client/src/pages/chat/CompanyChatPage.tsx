import { Megaphone } from 'lucide-react'
import { useState } from 'react'
import ChatPanel from '../../components/chat/ChatPanel'
import PageHeader from '../../components/ui/PageHeader'
import { useAuth } from '../../context/AuthContext'
import { newMessageId, SAMPLE_COMPANY_MESSAGES, type ChatMessage } from '../../lib/chatMockData'
import { profileName } from '../../lib/profileName'

/** One channel the whole company can read and post in. */
const CompanyChatPage = () => {
  const { profile } = useAuth()
  const currentUserId = profile?.user.id ?? 'me'
  const [messages, setMessages] = useState<ChatMessage[]>(SAMPLE_COMPANY_MESSAGES)

  const send = (text: string) =>
    setMessages((previous) => [
      ...previous,
      {
        id: newMessageId(),
        authorId: currentUserId,
        authorName: profileName(profile) || 'You',
        text,
        sentAt: new Date().toISOString(),
      },
    ])

  return (
    // Fills the viewport below the top bar so only the message list scrolls.
    <div className="flex h-[calc(var(--app-vh)*100-8rem)] min-h-[32rem] flex-col gap-4">
      <PageHeader title="Company Chat" subtitle="One conversation for everyone in the company." />
      <ChatPanel
        title="# company"
        subtitle="Everyone · announcements, questions and celebrations"
        leading={
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Megaphone size={18} />
          </span>
        }
        messages={messages}
        currentUserId={currentUserId}
        onSend={send}
        placeholder="Message everyone…"
      />
    </div>
  )
}

export default CompanyChatPage
