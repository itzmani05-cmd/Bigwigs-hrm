import { GrowBar } from '@/shared/components/anim/GrowBar'
const ProgressBar = ({ percent, label }: { percent: number; label?: string }) => {
  const clamped = Math.max(0, Math.min(100, percent))
  return (
    <div>
      {label && (
        <div className="mb-1 flex items-center justify-between text-xs text-on-surface-variant">
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
        <GrowBar className="h-full rounded-full bg-primary transition-all" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  )
}

export default ProgressBar
