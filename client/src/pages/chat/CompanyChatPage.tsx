import { useQuery } from '@tanstack/react-query'
import { Megaphone } from 'lucide-react'
import CelebrationBanner from '../../components/chat/CelebrationBanner'
import ChannelChat from '../../components/chat/ChannelChat'
import PageHeader from '../../components/ui/PageHeader'
import { fetchCompanyChannel } from '../../lib/chatApi'

const CompanyChatPage = () => {
  const { data: channel, isLoading, error } = useQuery({
    queryKey: ['chat', 'channel', 'company'],
    queryFn: fetchCompanyChannel,
  })

  return (
    <div className="flex h-[calc(var(--app-vh)*100-8rem)] min-h-[32rem] flex-col gap-4">
      <PageHeader title="Company Chat" subtitle="One conversation for everyone in the company." />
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
