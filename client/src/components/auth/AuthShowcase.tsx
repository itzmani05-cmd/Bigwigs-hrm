import { useEffect, useState, type ReactNode } from 'react'

// Drop real screenshots / GIFs into src/assets/login named attendance, payroll, projects, invoice, chat
// (.png .jpg .webp .gif .svg) and they replace the built-in previews below automatically.
const imageFiles = import.meta.glob('../../assets/login/*.{png,jpg,jpeg,webp,gif,svg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const imageFor = (key: string) =>
  Object.entries(imageFiles).find(([path]) => path.split('/').pop()!.startsWith(`${key}.`))?.[1]

const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-surface border border-border-base bg-surface-container-lowest p-4 shadow-xl ${className}`}>{children}</div>
)

const Avatar = ({ initials, tone }: { initials: string; tone: string }) => (
  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${tone}`}>{initials}</span>
)

const AttendanceMock = () => (
  <Card className="w-[330px]">
    <div className="flex items-center justify-between">
      <p className="font-heading text-[15px] font-semibold text-on-surface">Today&apos;s attendance</p>
      <span className="rounded-full bg-success/10 px-2 py-0.5 text-caption font-medium text-success-text">Live</span>
    </div>
    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
      {[
        ['Present', '42'],
        ['Late', '3'],
        ['On leave', '5'],
      ].map(([l, v]) => (
        <div key={l} className="rounded-control bg-surface-container-low py-2">
          <p className="font-mono text-lg font-bold text-on-surface">{v}</p>
          <p className="text-caption text-on-surface-variant">{l}</p>
        </div>
      ))}
    </div>
    <div className="mt-3 space-y-2.5">
      {[
        ['AR', 'Aarav Raman', '09:02', 'bg-secondary-fixed text-secondary'],
        ['PS', 'Priya Sharma', '09:14', 'bg-surface-container-high text-on-surface'],
        ['KM', 'Karthik M', '09:31', 'bg-secondary-fixed text-secondary'],
      ].map(([i, n, t, tone]) => (
        <div key={n} className="flex items-center gap-2.5">
          <Avatar initials={i} tone={tone} />
          <span className="flex-1 text-sm text-on-surface">{n}</span>
          <span className="font-mono text-caption text-on-surface-variant">{t}</span>
        </div>
      ))}
    </div>
  </Card>
)

const PayrollMock = () => (
  <Card className="w-[330px]">
    <p className="text-caption text-on-surface-variant">Payroll · October</p>
    <p className="mt-0.5 font-mono text-[26px] font-bold leading-8 text-on-surface">₹18,42,500</p>
    <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-container-high">
      <div className="h-full w-[78%] rounded-full bg-secondary" />
    </div>
    <p className="mt-1.5 text-caption text-on-surface-variant">39 of 50 payslips generated</p>
    <div className="mt-3 divide-y divide-border-base text-sm">
      {[
        ['Gross earnings', '₹21,10,000'],
        ['Deductions', '−₹2,67,500'],
        ['Net payable', '₹18,42,500'],
      ].map(([l, v], i) => (
        <div key={l} className="flex justify-between py-2">
          <span className="text-on-surface-variant">{l}</span>
          <span className={`font-mono text-on-surface ${i === 2 ? 'font-semibold' : ''}`}>{v}</span>
        </div>
      ))}
    </div>
  </Card>
)

const BOARD: [string, string[]][] = [
  ['To do', ['Design review', 'API docs']],
  ['In progress', ['Client portal', 'Mobile build']],
  ['Done', ['Onboarding flow']],
]

const ProjectsMock = () => (
  <div className="flex w-[380px] gap-3">
    {BOARD.map(([col, tasks]) => (
      <div key={col} className="flex-1 rounded-surface bg-surface-container-lowest/70 p-2 shadow-lg">
        <p className="mb-2 px-1 text-caption font-semibold text-on-surface-variant">{col}</p>
        <div className="space-y-2">
          {tasks.map((t, i) => (
            <div key={t} className="rounded-control border border-border-base bg-surface-container-lowest p-2">
              <span className={`mb-1.5 block h-1 w-8 rounded-full ${col === 'Done' ? 'bg-success' : i === 0 ? 'bg-secondary' : 'bg-primary'}`} />
              <p className="text-caption font-medium text-on-surface">{t}</p>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
)

const InvoiceMock = () => (
  <Card className="w-[330px]">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-caption text-on-surface-variant">Invoice</p>
        <p className="font-mono text-sm font-semibold text-on-surface">INV-2025-0148</p>
      </div>
      <span className="rounded-full bg-warning/10 px-2 py-0.5 text-caption font-medium text-warning-text">Due in 5 days</span>
    </div>
    <div className="mt-3 space-y-2 text-sm">
      {[
        ['Website redesign', '₹1,20,000'],
        ['Hosting (annual)', '₹24,000'],
        ['GST 18%', '₹25,920'],
      ].map(([l, v]) => (
        <div key={l} className="flex justify-between">
          <span className="text-on-surface-variant">{l}</span>
          <span className="font-mono text-on-surface">{v}</span>
        </div>
      ))}
    </div>
    <div className="mt-3 flex items-center justify-between border-t border-border-base pt-3">
      <span className="text-sm font-semibold text-on-surface">Total</span>
      <span className="font-mono text-lg font-bold text-on-surface">₹1,69,920</span>
    </div>
  </Card>
)

const ChatMock = () => (
  <Card className="w-[330px] space-y-3">
    <div className="flex items-center gap-2 border-b border-border-base pb-3">
      <Avatar initials="DT" tone="bg-primary text-on-primary" />
      <div>
        <p className="text-sm font-semibold text-on-surface">Design team</p>
        <p className="text-caption text-on-surface-variant">6 members online</p>
      </div>
    </div>
    <div className="flex items-end gap-2">
      <Avatar initials="PS" tone="bg-surface-container-high text-on-surface" />
      <p className="max-w-[220px] rounded-surface rounded-bl-none bg-surface-container px-3 py-2 text-sm text-on-surface">
        Client approved the new dashboard.
      </p>
    </div>
    <div className="flex justify-end">
      <p className="max-w-[220px] rounded-surface rounded-br-none bg-primary px-3 py-2 text-sm text-on-primary">Great, shipping it tomorrow.</p>
    </div>
    <div className="rounded-full border border-border-base px-3 py-2 text-caption text-on-surface-variant">Type a message…</div>
  </Card>
)

const SLIDES = [
  { key: 'attendance', title: 'Attendance, without the chasing', text: 'Live check-ins, late marks and leave\nin a single daily view.', Mock: AttendanceMock },
  { key: 'payroll', title: 'Payroll that runs itself', text: 'Salary structures, statutory deductions\nand payslips in a few clicks.', Mock: PayrollMock },
  { key: 'projects', title: 'Projects your team can follow', text: 'Plan work, assign tasks and\nsee progress at a glance.', Mock: ProjectsMock },
  { key: 'invoice', title: 'Invoicing and payments', text: 'Create GST invoices, track dues\nand record payments.', Mock: InvoiceMock },
  { key: 'chat', title: 'One place to talk', text: 'Team and project chat,\nright next to the work.', Mock: ChatMock },
]

const INTERVAL = 4500

/** Auto-advancing product tour for the auth panel. */
const AuthShowcase = () => {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL)
    return () => window.clearTimeout(id)
  }, [active, paused])

  const slide = SLIDES[active]

  return (
    <div
      className="relative flex w-full flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[min(62vh,580px)] w-full">
        {SLIDES.map(({ key, Mock }, i) => {
          const src = imageFor(key)
          return (
            <div
              key={key}
              aria-hidden={i !== active}
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                i === active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
              }`}
            >
              {src ? <img src={src} alt="" className="h-full w-auto max-w-full object-contain" /> : <Mock />}
            </div>
          )
        })}
      </div>

      <div className="mt-4 text-center" aria-live="polite">
        <h2 className="font-heading text-[26px] font-bold leading-snug tracking-tight text-on-surface">{slide.title}</h2>
        <p className="mx-auto mt-2 whitespace-pre-line text-base leading-snug text-on-surface-variant">{slide.text}</p>
      </div>

      <div className="mt-4 flex items-center gap-1.5">
        {SLIDES.map(({ key, title }, i) => (
          <button
            key={key}
            type="button"
            aria-label={`Show slide: ${title}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-primary' : 'w-1.5 bg-primary/25 hover:bg-primary/50'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default AuthShowcase
