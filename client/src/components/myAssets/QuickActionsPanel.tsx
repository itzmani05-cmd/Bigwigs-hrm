import { ChevronRight, PlusCircle, RotateCcw, Undo2, Wrench } from 'lucide-react'
import { Card, CardHeader } from '../ui/Card'
import type { ActionModalMode } from './types'

interface QuickAction {
  mode: ActionModalMode
  icon: typeof PlusCircle
  tone: string
  title: string
  description: string
}

const ACTIONS: QuickAction[] = [
  {
    mode: 'new',
    icon: PlusCircle,
    tone: 'bg-primary/10 text-primary',
    title: 'Request New Asset',
    description: 'Need a new laptop, monitor, or accessory?',
  },
  {
    mode: 'issue',
    icon: Wrench,
    tone: 'bg-secondary/10 text-secondary',
    title: 'Report an Issue',
    description: 'Facing any problem with your asset?',
  },
  {
    mode: 'replacement',
    icon: RotateCcw,
    tone: 'bg-warning/10 text-warning-text',
    title: 'Request Replacement',
    description: 'Request a replacement for your asset',
  },
  {
    mode: 'return',
    icon: Undo2,
    tone: 'bg-danger/10 text-danger-text',
    title: 'Return Asset',
    description: 'No longer need an asset? Initiate return',
  },
]

const QuickActionsPanel = ({ onSelect }: { onSelect: (mode: ActionModalMode) => void }) => (
  <Card>
    <CardHeader title="Quick Actions" />
    <div className="space-y-1">
      {ACTIONS.map((action) => (
        <button
          key={action.mode}
          type="button"
          onClick={() => onSelect(action.mode)}
          className="flex w-full items-center gap-3 rounded-control p-2.5 text-left transition hover:bg-surface-container-low"
        >
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${action.tone}`}>
            <action.icon size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-on-surface">{action.title}</p>
            <p className="truncate text-xs text-on-surface-variant">{action.description}</p>
          </div>
          <ChevronRight size={16} className="shrink-0 text-on-surface-variant" />
        </button>
      ))}
    </div>
  </Card>
)

export default QuickActionsPanel
