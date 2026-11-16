import { BellRing, CalendarDays, Cake, Check, Clock3, FileText, Pin } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/**
 * Product "props" scattered around the login form: a sticky note, a payslip,
 * a leave request, an ID badge. Each one floats on its own rhythm and shifts
 * a little with the pointer, so the page feels like a desk rather than a
 * template. Large screens only, and hidden from assistive tech.
 */
const Item = ({
  className,
  depth,
  rotate,
  dur,
  delay,
  amp,
  side,
  enter = 0,
  children,
}: {
  className: string
  depth: number
  rotate: number
  dur: number
  delay: number
  amp?: number
  /** Which edge the card flies in from. */
  side: 'l' | 'r'
  /** Entrance delay in ms. */
  enter?: number
  children: ReactNode
}) => (
  <div className={`auth-parallax absolute ${className}`} data-depth={depth}>
    <div className={side === 'l' ? 'auth-fly-l' : 'auth-fly-r'} style={{ '--enter': `${enter}ms` } as CSSProperties}>
      <div
        className="auth-float"
        style={{ '--r': `${rotate}deg`, '--dur': `${dur}s`, '--delay': `${delay}s`, '--amp': `${amp ?? 10}px`, transform: `rotate(${rotate}deg)` } as CSSProperties}
      >
        {children}
      </div>
    </div>
  </div>
)

const reducedMotion = () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Attendance count that ticks up as people "check in", then starts over. */
const useCheckInCount = () => {
  const [count, setCount] = useState(38)
  useEffect(() => {
    if (reducedMotion()) return
    const id = window.setInterval(() => setCount((c) => (c >= 48 ? 38 : c + 1)), 1100)
    return () => window.clearInterval(id)
  }, [])
  return count
}

/** Leave request that gets approved, shows the result, then resets: 0 pending, 1 pressed, 2 approved, 3 next. */
const useApprovalCycle = () => {
  const [stage, setStage] = useState(0)
  useEffect(() => {
    if (reducedMotion()) return
    const id = window.setInterval(() => setStage((n) => (n + 1) % 4), 1700)
    return () => window.clearInterval(id)
  }, [])
  return stage
}

const CONFETTI = [
  ['#f29a4a', -34, -44, 160],
  ['#244a73', 30, -52, -140],
  ['#2e9467', -12, -62, 220],
  ['#d92d3f', 44, -30, 90],
  ['#f29a4a', 8, -48, -200],
  ['#5b9bd5', -46, -22, 120],
] as const

const paper = 'rounded-surface border border-border-base bg-surface-container-lowest shadow-xl'

const TORN_EDGE =
  'polygon(0 0,100% 0,100% 94%,94% 100%,88% 94%,82% 100%,76% 94%,70% 100%,64% 94%,58% 100%,52% 94%,46% 100%,40% 94%,34% 100%,28% 94%,22% 100%,16% 94%,10% 100%,4% 94%,0 100%)'

const AuthDecor = () => {
  const root = useRef<HTMLDivElement>(null)
  const checkedIn = useCheckInCount()
  const stage = useApprovalCycle()

  useEffect(() => {
    if (typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5
        const y = event.clientY / window.innerHeight - 0.5
        root.current?.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
          const depth = Number(el.dataset.depth)
          el.style.transform = `translate3d(${x * depth * -1}px, ${y * depth * -1}px, 0)`
        })
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
      {/* Sticky note, pinned */}
      <Item className="left-[6%] top-[22%]" depth={34} rotate={-7} dur={8} delay={0.2} side="l" enter={150}>
        <div
          className="auth-note relative w-44 bg-[#fbd38d] px-4 pb-5 pt-6 text-[#5a3a0a] shadow-xl"
          style={{ borderRadius: '2px 2px 14px 2px' }}
        >
          <Pin size={18} className="absolute -top-2 left-1/2 -translate-x-1/2 -rotate-12 text-danger drop-shadow" />
          <p className="font-heading text-sm font-bold">Standup · 10:30</p>
          <p className="mt-1 text-xs leading-snug opacity-80">Approve pending leave before lunch. Payroll cut-off is Friday.</p>
        </div>
      </Item>

      {/* Attendance ring */}
      <Item className="left-[3%] top-[50%]" depth={22} rotate={4} dur={9} delay={1.1} side="l" enter={350}>
        <div className={`${paper} flex w-64 items-center gap-4 p-4`}>
          <svg viewBox="0 0 36 36" className="h-16 w-16 shrink-0 -rotate-90">
            <circle cx="18" cy="18" r="15.9155" fill="none" strokeWidth="3.4" className="stroke-surface-container-high" />
            <circle
              cx="18"
              cy="18"
              r="15.9155"
              fill="none"
              strokeWidth="3.4"
              strokeLinecap="round"
              pathLength={100}
              className="stroke-success"
              style={{ strokeDasharray: 100, strokeDashoffset: 100 - (checkedIn / 48) * 100, transition: 'stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </svg>
          <div>
            <p className="text-xs text-on-surface-variant">Checked in</p>
            <p className="font-mono text-2xl font-bold leading-7 text-on-surface">
              <span className="inline-block min-w-[1.6ch] tabular-nums">{checkedIn}</span><span className="text-base text-on-surface-variant"> / 48</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-success-text">
              <span className="auth-tick h-2 w-2 rounded-full bg-success" /> Live · checking in
            </p>
          </div>
        </div>
      </Item>

      {/* Leave request */}
      <Item className="bottom-[16%] left-[10%] max-[1179px]:hidden [@media(max-height:700px)]:hidden" depth={46} rotate={-3} dur={7} delay={2} side="l" enter={550}>
        <div className={`${paper} w-72 p-4`}>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-fixed text-xs font-bold text-secondary">PS</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-on-surface">Priya Sharma</p>
              <p className="text-xs text-on-surface-variant">Earned leave · 2 days</p>
            </div>
          </div>
          <div className="mt-3 flex h-7 items-center gap-2">
            {stage === 3 ? (
              <span className="auth-rise text-xs text-on-surface-variant">Next request…</span>
            ) : stage === 2 ? (
              <span className="auth-rise inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success-text">
                <Check size={12} /> Approved · Priya notified
              </span>
            ) : (
              <>
                <span
                  key={stage === 1 ? 'press' : 'idle'}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white transition-colors duration-300 ${stage === 1 ? 'auth-press bg-success/80 ring-4 ring-success/25' : 'bg-success'}`}
                >
                  <Check size={12} /> Approve
                </span>
                <span className="rounded-full border border-border-base px-3 py-1 text-xs font-semibold text-on-surface-variant">Reject</span>
              </>
            )}
          </div>
        </div>
      </Item>

      {/* Payslip with a torn edge */}
      <Item className="right-[4%] top-[12%]" depth={40} rotate={5} dur={8.5} delay={0.6} side="r" enter={250}>
        <div className={`${paper} relative w-64 p-4 pb-6`} style={{ clipPath: TORN_EDGE }}>
          <span className="auth-stamp absolute right-3 top-9 rounded-control border-2 border-success px-2 py-0.5 font-heading text-sm font-extrabold uppercase tracking-widest text-success">
            Paid
          </span>
          <div className="flex items-center gap-2 text-xs text-on-surface-variant">
            <FileText size={14} /> Payslip · November
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-on-surface">₹1,02,450</p>
          <div className="mt-3 space-y-1.5 text-[11px] text-on-surface-variant">
            <div className="flex justify-between"><span>Basic</span><span className="font-mono">51,225</span></div>
            <div className="flex justify-between"><span>HRA</span><span className="font-mono">25,612</span></div>
            <div className="flex justify-between"><span>PF</span><span className="font-mono text-danger-text">−6,147</span></div>
          </div>
        </div>
      </Item>

      {/* Employee ID badge */}
      <Item className="right-[7%] top-[46%]" depth={28} rotate={0} dur={10} delay={1.6} amp={6} side="r" enter={450}>
        <div className="auth-swing flex flex-col items-center" style={{ '--a': '5deg' } as CSSProperties}>
          <span className="h-8 w-px bg-on-surface-variant/40" />
          <div className={`${paper} w-44 overflow-hidden text-center`}>
            <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-surface-container-high" />
            <div className="mt-2 h-3 bg-primary" />
          <div className="px-4 pb-4 pt-3">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-tertiary text-lg font-bold text-on-tertiary">AR</span>
            <p className="mt-2 text-sm font-semibold text-on-surface">Aarav Raman</p>
            <p className="text-[11px] text-on-surface-variant">Product Designer</p>
            <p className="mt-2 inline-block rounded-control bg-surface-container px-2 py-0.5 font-mono text-[10px] text-on-surface-variant">EMP-0142</p>
          </div>
          </div>
        </div>
      </Item>

      {/* Birthday + small chips */}
      <Item className="bottom-[10%] right-[7%] max-[1279px]:hidden [@media(max-height:700px)]:hidden" depth={52} rotate={3} dur={7.5} delay={0.9} side="r" enter={650}>
        <div className={`${paper} flex w-60 items-center gap-3 p-3.5`}>
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-warning/15 text-warning-text">
            <Cake size={18} />
            {CONFETTI.map(([color, x, y, rot], index) => (
              <i
                key={index}
                className="auth-confetti absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-[1px]"
                style={{ background: color, '--cx': `${x}px`, '--cy': `${y}px`, '--cr': `${rot}deg`, animationDelay: `${index * 0.12}s` } as CSSProperties}
              />
            ))}
          </span>
          <div>
            <p className="text-xs text-on-surface-variant">Tomorrow</p>
            <p className="text-sm font-semibold text-on-surface">Karthik&apos;s birthday</p>
          </div>
        </div>
      </Item>
      <Item className="right-[31%] top-[6%] max-[1279px]:hidden" depth={60} rotate={-2} dur={6.5} delay={1.3} amp={8} side="r" enter={850}>
        <div className="flex items-center gap-1.5 rounded-full border border-border-base bg-surface-container-lowest px-3 py-1.5 text-xs font-medium text-on-surface shadow-lg">
          <CalendarDays size={13} className="text-primary" /> Diwali · 12 Nov
        </div>
      </Item>
      <Item className="left-[27%] top-[16%] max-[1279px]:hidden" depth={58} rotate={2} dur={6} delay={0.4} amp={8} side="l" enter={800}>
        <div className="flex items-center gap-1.5 rounded-full border border-border-base bg-surface-container-lowest px-3 py-1.5 text-xs font-medium text-on-surface shadow-lg">
          <Clock3 size={13} className="text-tertiary" /> Shift · 09:00 – 18:00
        </div>
      </Item>

      {/* Notification that pops in now and then */}
      <Item className="bottom-[32%] right-[28%] max-[1439px]:hidden" depth={64} rotate={-2} dur={7} delay={0.7} amp={7} side="r" enter={1000}>
        <div className="auth-toast flex items-center gap-2.5 rounded-surface border border-border-base bg-surface-container-lowest px-3.5 py-2.5 shadow-xl">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
            <BellRing size={14} />
          </span>
          <div>
            <p className="text-xs font-semibold text-on-surface">Leave approved</p>
            <p className="text-[11px] text-on-surface-variant">just now</p>
          </div>
        </div>
      </Item>
    </div>
  )
}

export default AuthDecor
