import { Briefcase, CalendarCheck, FolderKanban, Users, Wallet } from 'lucide-react'
import { Lottie } from 'lottie-react'
import { useEffect, useState } from 'react'

/** Any Lottie JSON dropped into src/assets/lottie is picked up (first file, alphabetically); lazy-loaded. */
const animationFiles = import.meta.glob('../../assets/lottie/*.json', { import: 'default' })
const firstLoader = Object.keys(animationFiles).sort().map((key) => animationFiles[key])[0]

const TILES = [
  { icon: CalendarCheck, className: 'left-2 top-6 -rotate-6' },
  { icon: Wallet, className: 'right-2 top-0 rotate-6' },
  { icon: Users, className: 'left-8 bottom-4 rotate-3' },
  { icon: FolderKanban, className: 'right-6 bottom-8 -rotate-3' },
]

/** Animated Lottie illustration for the login panel, with a static icon fallback when no file is present. */
const LoginAnimation = () => {
  const [data, setData] = useState<object | null>(null)

  useEffect(() => {
    let active = true
    void firstLoader?.().then((json) => {
      if (active) setData(json as object)
    })
    return () => {
      active = false
    }
  }, [])

  if (data) 
    return <Lottie src={data} loop className="mx-auto h-54 w-full max-w-sm" />

  return (
    <div className="relative mx-auto h-56 w-72">
      <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-white text-[#0052e0] shadow-xl">
        <Briefcase size={42} strokeWidth={1.6} />
      </div>
      {TILES.map(({ icon: Icon, className }) => (
        <span key={className} className={`absolute flex h-14 w-14 items-center justify-center rounded-2xl bg-white/25 shadow-lg backdrop-blur ${className}`}>
          <Icon size={26} />
        </span>
      ))}
    </div>
  )
}

export default LoginAnimation
