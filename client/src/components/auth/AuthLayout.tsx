import { CalendarDays, Clock3, FolderKanban, Wallet } from 'lucide-react'
import { gsap } from 'gsap'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Fragment, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.webp'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
  /** Decorative glyph shown after the title; hidden from the accessible name. */
  titleAccessory?: string
}

const FEATURES = [
  { icon: Clock3, name: 'Attendance', text: 'Track check-ins, shifts and timesheets in real time.', tile: 'bg-primary/10 text-primary' },
  { icon: CalendarDays, name: 'Leave', text: 'Request, approve and balance time off without spreadsheets.', tile: 'bg-success/10 text-success-text' },
  { icon: Wallet, name: 'Payroll', text: 'Run accurate monthly payroll with payslips for everyone.', tile: 'bg-tertiary/15 text-warning-text' },
  { icon: FolderKanban, name: 'Projects', text: 'Plan work, assign tasks and keep every team in sync.', tile: 'bg-[#8b5cf6]/12 text-[#7c3aed]' },
]

/** Fine speckle, two tiles of thresholded noise: periwinkle specks and white specks (static, so reduced motion is respected). */
const GRAIN_BLUE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='1' seed='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.62 0 0 0 0 0.96 9 0 0 0 -5.3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
const GRAIN_WHITE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' seed='8' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 9 0 0 0 -5.4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const EASE = [0.16, 1, 0.3, 1] as const
const stack: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } } }
const rise: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } } }
/** Headline words: each rises out of its line mask while a blur and fade resolve, staggered word by word. */
const wordIn: Variants = {
  hidden: { y: '105%', opacity: 0, filter: 'blur(10px)' },
  show: (index: number) => ({ y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.85, ease: EASE, delay: 0.3 + index * 0.1 } }),
}
const cardIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (index: number) => ({ opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE, delay: 1.1 + index * 0.12 } }),
}

const HEADLINE_LINES = ['Your Workplace', 'Everything Connected with', 'Bigwigs WorkOS']
// Running word index per line so the stagger carries on across lines.
const LINE_STARTS = HEADLINE_LINES.map((_, i) => HEADLINE_LINES.slice(0, i).reduce((n, l) => n + l.split(' ').length, 0))

/** The hand-drawn orange accent. Same path and colour wherever it is used; it draws itself in. */
const Swoosh = ({ className, delay, reduce }: { className: string; delay: number; reduce: boolean | null }) => (
  <svg aria-hidden="true" viewBox="0 0 43 10" fill="none" className={`pointer-events-none absolute overflow-visible ${className}`}>
    <motion.path
      d="M1.2 7.4 C 10 9.6, 27 8.6, 41.8 2.4"
      stroke="#FF7A32"
      strokeWidth="2"
      strokeLinecap="round"
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    />
  </svg>
)

/** One wave layer: a 2400-wide sine strip (period 1200) that scrolls by half its width. */
const Wave = ({ d, opacity, dur, bob, className }: { d: string; opacity: number; dur: number; bob: number; className: string }) => (
  <div className={`auth-wave-bob absolute inset-x-0 ${className}`} style={{ '--bob': `${bob}s` } as CSSProperties}>
    <div className="auth-wave h-full w-[200%]" style={{ '--dur': `${dur}s` } as CSSProperties}>
      <svg viewBox="0 0 2400 600" preserveAspectRatio="none" className="block h-full w-full" aria-hidden="true">
        <path d={d} style={{ fill: 'var(--color-primary)', fillOpacity: opacity }} />
      </svg>
    </div>
  </div>
)

/** One column of the connected feature grid. Hover is just a soft tint and the heading picking up the brand colour. */
const FeatureCard = ({ feature, index }: { feature: (typeof FEATURES)[number]; index: number }) => {
  const { icon: Icon, name, text, tile } = feature
  return (
    <motion.div
      custom={index}
      variants={cardIn}
      className="group relative flex flex-col border-border-base/70 p-5 transition-colors duration-200 hover:bg-primary/[0.04] max-lg:[&:nth-child(even)]:border-l max-lg:[&:nth-child(n+3)]:border-t lg:[&:not(:first-child)]:border-l xl:p-6"
    >
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tile}`}>
        <Icon size={22} />
      </span>
      <p className="mt-4 font-heading text-xl font-bold tracking-tight text-on-surface transition-colors duration-200 group-hover:text-primary">{name}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">{text}</p>
    </motion.div>
  )
}

/**
 * Split auth layout: a white sign-in panel on the left, and on the right a
 * headline plus product cards over a soft lavender backdrop of drifting waves.
 */
const AuthLayout = ({ title, subtitle, children, footer, titleAccessory }: AuthLayoutProps) => {
  const reduce = useReducedMotion()
  const waves = useRef<HTMLDivElement>(null)
  const orbB = useRef<HTMLDivElement>(null)

  // GSAP: drifting colour orbs, plus the wave field easing toward the pointer.
  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.to(orbB.current, { x: -80, y: -50, scale: 1.2, duration: 14, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1 })
    })
    const moveX = gsap.quickTo(waves.current, 'x', { duration: 1.4, ease: 'power3.out' })
    const moveY = gsap.quickTo(waves.current, 'y', { duration: 1.4, ease: 'power3.out' })
    const onMove = (event: PointerEvent) => {
      moveX((event.clientX / window.innerWidth - 0.5) * -36)
      moveY((event.clientY / window.innerHeight - 0.5) * -22)
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      ctx.revert()
    }
  }, [reduce])

  return (
    <div
      className="relative flex h-full flex-col overflow-y-auto overflow-x-hidden"
      style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 11%, var(--color-surface-container-lowest)), color-mix(in srgb, var(--color-primary) 22%, var(--color-surface-container-lowest)))' }}
    >
      {/* Moving wave backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div ref={orbB} className="absolute -right-16 bottom-[6%] h-[30rem] w-[30rem] rounded-full bg-tertiary/20 blur-3xl" />
        <div ref={waves} className="absolute -inset-10">
        <Wave className="bottom-[-4%] h-[62%]" opacity={0.1} dur={34} bob={11} d="M0 300 Q300 90 600 300 T1200 300 T1800 300 T2400 300 V600 H0 Z" />
        <Wave className="bottom-[-8%] h-[50%]" opacity={0.14} dur={26} bob={8} d="M0 280 Q300 440 600 280 T1200 280 T1800 280 T2400 280 V600 H0 Z" />
        <Wave className="bottom-[-12%] h-[38%]" opacity={0.2} dur={19} bob={6} d="M0 260 Q300 110 600 260 T1200 260 T1800 260 T2400 260 V600 H0 Z" />
        </div>
        {/* Fine speckled grain across the whole viewport, behind the content */}
        <div className="absolute inset-0 opacity-[0.22]" style={{ backgroundImage: GRAIN_BLUE, backgroundSize: '240px 240px' }} />
        <div className="absolute inset-0 opacity-[0.45]" style={{ backgroundImage: GRAIN_WHITE, backgroundSize: '240px 240px' }} />
      </div>

      <div className="relative grid flex-1 p-4 sm:p-6 lg:grid-cols-[1fr_minmax(380px,34%)] lg:content-center lg:p-10">
        {/* Sign-in panel */}
        <motion.section initial={reduce ? false : { opacity: 0, x: 70 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: EASE }} className="mx-auto flex w-full max-w-md flex-col rounded-2xl border border-border-base bg-surface-container-lowest px-7 pb-5 pt-8 shadow-xl shadow-primary/10 sm:px-10 lg:order-2 lg:max-w-none lg:rounded-l-none">
          <motion.div variants={stack} initial={reduce ? false : 'hidden'} animate="show" className="flex flex-1 flex-col justify-center">
            {/* Logo + a hand-drawn orange swoosh under "OS". The swoosh is placed in % of the logo box (OS spans 54-69% across, baseline ~81% down), so it holds its position at every size. */}
            <motion.div
              variants={rise}
              className="relative mx-auto mb-4 w-fit"
            >
              <img
                src={logo}
                alt="BIGWIGS WORKOS Logo"
                width={274}
                height={128}
                decoding="async"
                className="app-logo block h-20 w-auto object-contain sm:h-24"
              />
              <Swoosh reduce={reduce} delay={1.1} className="left-[53.6%] top-[83%] h-[7.8%] w-[15.7%]" />
            </motion.div>
            <motion.h1 variants={rise} className="text-center font-heading text-[30px] font-bold leading-tight tracking-tight text-on-surface">
              {title}
              {titleAccessory && <span aria-hidden="true"> {titleAccessory}</span>}
            </motion.h1>
            <motion.p variants={rise} className="mx-auto mt-2 max-w-xs text-center text-base text-on-surface-variant">{subtitle}</motion.p>
            <motion.div variants={rise} className="mx-auto mt-6 w-full max-w-sm">{children}</motion.div>
            {footer && <motion.div variants={rise} className="mt-6 text-center text-base text-on-surface-variant">{footer}</motion.div>}
          </motion.div>
          <div className="mt-6 text-center">
            <nav aria-label="Legal" className="flex items-center justify-center gap-3 text-xs text-on-surface-variant">
              <Link to="/privacy" className="rounded px-1 transition-colors hover:text-primary hover:underline">Privacy Policy</Link>
              <span aria-hidden="true" className="h-3 w-px bg-border-base" />
              <Link to="/terms" className="rounded px-1 transition-colors hover:text-primary hover:underline">Terms of Service</Link>
            </nav>
          </div>
        </motion.section>

        {/* Headline + product cards (large screens) */}
        <aside className="mt-8 flex min-w-0 flex-col justify-between [container-type:inline-size] lg:mt-0" aria-hidden="true">
          <div className="px-1 pt-4 text-center lg:px-14 lg:pt-10 lg:text-left xl:px-20">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.12] tracking-tight text-on-surface sm:text-[40px] lg:[font-size:min(76px,calc((100cqw-10rem)/14.2))]">
              {HEADLINE_LINES.map((line, lineIndex) => (
                <span key={line} className={`block overflow-hidden pb-[0.14em] lg:whitespace-nowrap ${lineIndex === HEADLINE_LINES.length - 1 ? 'text-primary' : ''}`}>
                  {line.split(' ').map((word, wordIndex) => (
                    <Fragment key={`${word}-${wordIndex}`}>
                      <motion.span
                        custom={LINE_STARTS[lineIndex] + wordIndex}
                        variants={wordIn}
                        initial={reduce ? false : 'hidden'}
                        animate="show"
                        className="inline-block origin-bottom-left"
                      >
                        {word === 'WorkOS' ? (
                          <>
                            Work
                            <span className="relative inline-block">
                              OS
                              <Swoosh reduce={reduce} delay={1.7} className="-left-[5%] top-[86%] h-auto w-[110%]" />
                            </span>
                          </>
                        ) : (
                          word
                        )}
                      </motion.span>{' '}
                    </Fragment>
                  ))}
                </span>
              ))}
            </h2>
            {/* <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
              className="mx-auto mt-6 max-w-lg text-base leading-relaxed lg:mx-0 lg:text-lg text-on-surface-variant"
            >
              Attendance, leave, payroll, projects and invoicing in one workspace, built for how your company actually works.
            </motion.p> */}
          </div>
          <div className="mt-6 lg:mt-8 lg:pl-9 xl:pl-14">
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="pb-3 text-center text-xs font-semibold uppercase lg:pl-5 lg:text-left xl:pl-6 tracking-[0.14em] text-on-surface-variant"
            >
              What&apos;s possible with WorkOS
            </motion.p>
            <motion.div initial={reduce ? false : 'hidden'} animate="show" className="grid grid-cols-2 overflow-hidden rounded-l-2xl border-y border-l border-border-base/70 bg-surface-container-lowest/60 backdrop-blur-md lg:grid-cols-4">
              {FEATURES.map((feature, index) => (
                <FeatureCard key={feature.name} feature={feature} index={index} />
              ))}
            </motion.div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default AuthLayout
