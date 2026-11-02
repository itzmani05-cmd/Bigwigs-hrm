import type { ComponentProps } from 'react'
import { useAuth } from '../../context/AuthContext'
import { getApiErrorMessage } from '../../lib/api'
import type { ChatChannel } from '../../lib/chatApi'
import { ErrorState } from '../ui/States'
import { ChatSkeleton } from '../ui/Skeleton'
import ChatPanel from './ChatPanel'
import { useChatChannel } from './useChatChannel'

type DisplayProps = Pick<
  ComponentProps<typeof ChatPanel>,
  'title' | 'subtitle' | 'leading' | 'headerStart' | 'placeholder' | 'emptyTitle' | 'emptyHint'
>

interface ChannelChatProps extends DisplayProps {
  channel: ChatChannel | undefined
  channelLoading: boolean
  channelError: unknown
}

const LiveChannel = ({ channel, ...display }: DisplayProps & { channel: ChatChannel }) => {
  const { profile } = useAuth()
  const chat = useChatChannel(channel.id)

  if (chat.error) {
    return <ErrorState message={getApiErrorMessage(chat.error, 'Could not load messages.')} />
  }

  return (
    <ChatPanel
      {...display}
      messages={chat.messages}
      currentUserId={profile?.user.id ?? ''}
      loading={chat.loading}
      hasOlder={chat.hasOlder}
      loadingOlder={chat.loadingOlder}
      connection={chat.connection}
      canPost={channel.canPost}
      canModerate={channel.canModerate}
      onSend={chat.send}
      onEdit={chat.edit}
      onDelete={chat.remove}
      onLoadOlder={() => void chat.loadOlder()}
    />
  )
}

const ChannelChat = ({ channel, channelLoading, channelError, ...display }: ChannelChatProps) => {
  if (channelLoading) {
    return (
      <div className="flex flex-1 flex-col justify-end rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-4">
        <ChatSkeleton />
      </div>
    )
  }

  if (channelError || !channel) {
    return <ErrorState message={getApiErrorMessage(channelError, 'Could not open this conversation.')} />
  }

  return <LiveChannel key={channel.id} channel={channel} {...display} />
}

export default ChannelChat
