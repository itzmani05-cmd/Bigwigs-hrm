import { BarChart3, CalendarCheck, Coins, Layers, Leaf, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '@/assets/logo.webp'

interface AuthLayoutProps {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
  /** Decorative glyph shown after the title; hidden from the accessible name. */
  titleAccessory?: string
  /** Tighter vertical spacing so a longer form still fits one screen on desktop. */
  compact?: boolean
}

const FEATURES = [
  { icon: CalendarCheck, name: 'Attendance', text: 'Track check-ins, shifts and work hours', color: 'text-info-fg' },
  { icon: Leaf, name: 'Leave', text: 'Request, approve and track leaves', color: 'text-success-dot' },
  { icon: Coins, name: 'Payroll', text: 'Automate salary, PF, ESI and payouts', color: 'text-warning-dot' },
  { icon: Layers, name: 'Projects', text: 'Plan, assign and track progress', color: 'text-info-fg' },
  { icon: BarChart3, name: 'Productivity', text: 'Monitor targets and performance', color: 'text-info-fg' },
  { icon: ShieldCheck, name: 'Compliance', text: 'Stay aligned with company policies', color: 'text-warning-dot' },
]

const EASE = [0.16, 1, 0.3, 1] as const

/** The orange phrase loops: printed one letter at a time, underlined, held, then erased. */
const TYPED_TEXT = 'Bigwigs Team'
const TYPE_START_MS = 900 // before the first letter
const TYPE_MS = 90 // per letter typed
const DELETE_MS = 45 // per letter erased
const HOLD_MS = 2000 // phrase stays on screen once underlined

const stack: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } } }
const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
}
const cardIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE, delay: 0.6 + index * 0.08 },
  }),
}

/** The hand-drawn orange accent. Same colour wherever it is used; it draws itself in. `stretch` is the long, shallow underline. */
const Swoosh = ({
  className,
  delay,
  reduce,
  show = true,
  stretch = false,
}: {
  className: string
  delay: number
  reduce: boolean | null
  show?: boolean
  stretch?: boolean
}) => (
  <svg
    aria-hidden="true"
    viewBox={stretch ? '0 0 200 12' : '0 0 43 10'}
    fill="none"
    className={`pointer-events-none absolute overflow-visible ${className}`}
  >
    <motion.path
      d={stretch ? 'M2 9 C 45 12.5, 125 11.5, 198 3' : 'M1.2 7.4 C 10 9.6, 27 8.6, 41.8 2.4'}
      stroke="var(--warning-dot)"
      strokeWidth={stretch ? 1.1 : 2}
      strokeLinecap="round"
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
      transition={{ duration: show ? 0.9 : 0.45, delay: show ? delay : 0, ease: EASE }}
    />
  </svg>
)

/**
 * Types TYPED_TEXT letter by letter, draws the underline, holds, erases the underline and the
 * letters right to left, then starts over. Every letter is laid out the whole time (opacity 0 when
 * not typed), so nothing shifts. Screen readers get the plain text; with reduced motion the full
 * phrase and underline are simply shown.
 */
const TypedPhrase = ({ reduce }: { reduce: boolean | null }) => {
  const total = TYPED_TEXT.length
  const [count, setCount] = useState(reduce ? total : 0)
  const [drawn, setDrawn] = useState(!!reduce)

  useEffect(() => {
    if (reduce) {
      setCount(total)
      setDrawn(true)
      return
    }
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms)
      })
    void (async () => {
      await wait(TYPE_START_MS)
      while (!cancelled) {
        for (let i = 1; i <= total; i++) {
          setCount(i)
          await wait(TYPE_MS)
          if (cancelled) return
        }
        await wait(150)
        if (cancelled) return
        setDrawn(true)
        await wait(900 + HOLD_MS)
        if (cancelled) return
        setDrawn(false)
        await wait(450)
        for (let i = total - 1; i >= 0; i--) {
          if (cancelled) return
          setCount(i)
          await wait(DELETE_MS)
        }
        await wait(500)
      }
    })()
    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
    }
  }, [reduce, total])

  return (
    <span className="relative inline-block text-warning-dot">
      <span className="sr-only">{TYPED_TEXT}</span>
      <span aria-hidden="true">
        {TYPED_TEXT.split('').map((char, i) => (
          <span key={i} className="inline-block whitespace-pre" style={{ opacity: i < count ? 1 : 0 }}>
            {char}
          </span>
        ))}
      </span>
      <Swoosh reduce={reduce} delay={0} show={drawn} stretch className="left-0 top-[calc(100%+0.02em)] h-auto w-full" />
    </span>
  )
}

const FeatureCard = ({ feature, index }: { feature: (typeof FEATURES)[number]; index: number }) => {
  const { icon: Icon, name, text, color } = feature
  const reduce = useReducedMotion()
  return (
    <motion.div
      custom={index}
      variants={cardIn}
      whileHover={reduce ? undefined : { y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      className="flex flex-col rounded-2xl border border-border-base/70 bg-surface-container-lowest/80 p-4 shadow-sm backdrop-blur-md transition-shadow duration-200 hover:shadow-md"
    >
      {/* Each icon bobs gently, out of step with its neighbours. */}
      <motion.span
        aria-hidden="true"
        className="inline-flex w-fit"
        animate={reduce ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 3.2, ease: 'easeInOut', repeat: Infinity, delay: 1.4 + index * 0.35 }}
      >
        <Icon size={26} strokeWidth={1.75} className={color} />
      </motion.span>
      <p className="mt-3 font-heading text-base font-bold tracking-tight text-on-surface">{name}</p>
      <p className="mt-1 text-sm leading-snug text-on-surface-variant">{text}</p>
    </motion.div>
  )
}

/**
 * Split auth layout: a white sign-in panel on the right, and on the left a
 * headline plus product cards over a plain light-gray backdrop.
 */
const AuthLayout = ({ title, subtitle, children, footer, titleAccessory, compact = false }: AuthLayoutProps) => {
  const reduce = useReducedMotion()

  return (
    <div
      className="relative flex h-full flex-col overflow-y-auto overflow-x-hidden"
      style={{
        background: 'linear-gradient(160deg, var(--color-surface-container), var(--color-surface-container-high))',
      }}
    >
      <div
        className={`relative mx-auto grid w-full max-w-[1430px] flex-1 px-4 py-4 sm:px-8 sm:py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,455px)] lg:content-center lg:gap-x-10 lg:px-12 xl:px-16 ${compact ? 'lg:py-2' : 'lg:py-10'}`}
      >
        {/* Sign-in panel */}
        <motion.section
          initial={reduce ? false : { opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className={`mx-auto flex w-full max-w-md flex-col rounded-2xl border border-border-base bg-surface-container-lowest px-7 pb-5 pt-8 shadow-xl shadow-primary/10 sm:px-10 lg:order-2 lg:max-w-none lg:rounded-l-none ${compact ? 'lg:pb-2 lg:pt-3' : ''}`}
        >
          <motion.div
            variants={stack}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="flex flex-1 flex-col justify-center"
          >
            {/* Logo + a hand-drawn orange swoosh under "OS". The swoosh is placed in % of the logo box (OS spans 54-69% across, baseline ~81% down), so it holds its position at every size. */}
            <motion.div variants={rise} className={`relative mx-auto w-fit ${compact ? 'mb-4 lg:mb-2' : 'mb-4'}`}>
              <img
                src={logo}
                alt="BIGWIGS WORKOS Logo"
                width={274}
                height={128}
                decoding="async"
                className={`app-logo block h-20 w-auto object-contain ${compact ? 'sm:h-24 lg:h-12' : 'sm:h-24'}`}
              />
              <Swoosh reduce={reduce} delay={1.1} className="left-[53.6%] top-[83%] h-[7.8%] w-[15.7%]" />
            </motion.div>
            <motion.h1
              variants={rise}
              className={`text-center font-heading text-[30px] font-bold leading-tight tracking-tight text-on-surface ${compact ? 'lg:text-[26px]' : ''}`}
            >
              {title}
              {titleAccessory && <span aria-hidden="true"> {titleAccessory}</span>}
            </motion.h1>
            <motion.p variants={rise} className="mx-auto mt-2 max-w-xs text-center text-base text-on-surface-variant">
              {subtitle}
            </motion.p>
            <motion.div variants={rise} className={`mx-auto mt-6 w-full max-w-[18.5rem] ${compact ? 'lg:mt-3' : ''}`}>
              {children}
            </motion.div>
            {footer && (
              <motion.div variants={rise} className="mt-6 text-center text-base text-on-surface-variant">
                {footer}
              </motion.div>
            )}
          </motion.div>
          <div className={`mt-6 text-center ${compact ? 'lg:mt-2' : ''}`}>
            <nav aria-label="Legal" className="flex items-center justify-center gap-3 text-xs text-on-surface-variant">
              <Link to="/privacy" className="rounded px-1 transition-colors hover:text-primary hover:underline">
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="h-3 w-px bg-border-base" />
              <Link to="/terms" className="rounded px-1 transition-colors hover:text-primary hover:underline">
                Terms of Service
              </Link>
            </nav>
          </div>
        </motion.section>

        {/* Headline + product cards */}
        <aside className="mt-8 flex min-w-0 flex-col justify-center gap-6 lg:mt-0">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex justify-center lg:justify-start"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-warning-dot/30 bg-warning-dot/10 px-4 py-1.5 text-sm font-medium text-on-surface">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-warning-dot" />
              People{' '}
              <span aria-hidden="true" className="text-warning-dot">
                ·
              </span>{' '}
              Process{' '}
              <span aria-hidden="true" className="text-warning-dot">
                ·
              </span>{' '}
              Productivity
            </span>
          </motion.div>
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="text-center font-heading text-[34px] font-extrabold leading-[1.1] tracking-tight text-on-surface sm:text-[44px] lg:text-left lg:text-[clamp(40px,4.4vw,64px)]"
          >
            A Smarter Workplace for
            <span className="block">
              the <TypedPhrase reduce={reduce} />
            </span>
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mx-auto max-w-lg text-center text-lg leading-relaxed text-on-surface-variant lg:mx-0 lg:text-left"
          >
            Manage your people, attendance, leaves, payroll, projects and productivity — all in one secure platform.
          </motion.p>
          <motion.div
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {FEATURES.map((feature, index) => (
              <FeatureCard key={feature.name} feature={feature} index={index} />
            ))}
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex w-full items-center gap-4 text-sm text-on-surface-variant"
          >
            <span aria-hidden="true" className="h-px flex-1 bg-on-surface-variant/35" />
            <span>Trusted by Bigwigs Technologies</span>
            <img
              src={logo}
              alt=""
              aria-hidden="true"
              width={274}
              height={128}
              className="app-logo h-7 w-auto object-contain"
            />
            <span aria-hidden="true" className="h-px flex-1 bg-on-surface-variant/35" />
          </motion.div>
        </aside>
      </div>
    </div>
  )
}

export default AuthLayout
