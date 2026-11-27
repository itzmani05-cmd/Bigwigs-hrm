import { useQuery } from '@tanstack/react-query'
import { Megaphone } from 'lucide-react'
import CelebrationBanner from '@/features/chat/components/CelebrationBanner'
import ChannelChat from '@/features/chat/components/ChannelChat'
import { fetchCompanyChannel } from '@/features/chat/api/chat'

const CompanyChatPage = () => {
  const {
    data: channel,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['chat', 'channel', 'company'],
    queryFn: fetchCompanyChannel,
  })

  return (
    <div className="flex h-[calc(var(--app-vh)*100-6rem)] min-h-[24rem] md:h-[calc(var(--app-vh)*100-8.5rem)] flex-col gap-4">
      <CelebrationBanner />
      <ChannelChat
        channel={channel}
        channelLoading={isLoading}
        channelError={error}
        title="# company"
        subtitle="Everyone · announcements, questions and celebrations"
        leading={
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <Megaphone size={18} />
          </span>
        }
        placeholder="Message everyone…"
      />
    </div>
  )
}

export default CompanyChatPage
