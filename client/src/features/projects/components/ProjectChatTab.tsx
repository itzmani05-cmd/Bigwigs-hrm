import { useQuery } from '@tanstack/react-query'
import ChannelChat from '@/features/chat/components/ChannelChat'
import { fetchProjectChannel } from '@/features/chat/api/chat'
import { projectLogoColor } from '@/features/projects/utils/projectColor'
import type { Project } from '@/shared/types/api'

const ProjectChatTab = ({ project }: { project: Project }) => {
  const {
    data: channel,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['chat', 'channel', 'project', project.id],
    queryFn: () => fetchProjectChannel(project.id),
  })

  const members = project._count.members

  return (
    <div className="flex h-[calc(var(--app-vh)*100-18rem)] min-h-[28rem] flex-col">
      <ChannelChat
        channel={channel}
        channelLoading={isLoading}
        channelError={error}
        title={`${project.name} chat`}
        subtitle={`${members} member${members === 1 ? '' : 's'}`}
        leading={
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-sm font-bold ${projectLogoColor(project.id)}`}
          >
            {project.name.charAt(0).toUpperCase()}
          </span>
        }
        placeholder={`Message ${project.name}…`}
        emptyHint="Say hello to the team — share updates, questions and blockers here."
      />
    </div>
  )
}

export default ProjectChatTab
