import { useId } from 'react'

interface SparklineProps {
  data: number[]
  /** CSS colour for the line; defaults to the primary colour. */
  color?: string
  className?: string
}

const W = 100
const H = 28
const PAD = 3

/** Tiny trend line that draws itself in; the last point is marked with a pulsing dot. */
const Sparkline = ({ data, color = 'var(--color-primary)', className = '' }: SparklineProps) => {
  const gradientId = useId()
  if (data.length < 2) return null
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const points = data.map((v, i) => ({
    x: PAD + (i / (data.length - 1)) * (W - PAD * 2),
    y: max === min ? H / 2 : H - PAD - ((v - min) / range) * (H - PAD * 2),
  }))
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const last = points[points.length - 1]
  const area = `${line} L${last.x} ${H} L${points[0].x} ${H} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={`h-7 w-full overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} className="spark-area" />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        vectorEffect="non-scaling-stroke"
        className="spark-line"
      />
      <circle cx={last.x} cy={last.y} r="2.2" fill={color} className="spark-dot" />
      <circle cx={last.x} cy={last.y} r="2.2" fill={color} className="spark-ping" />
    </svg>
  )
}

export default Sparkline
