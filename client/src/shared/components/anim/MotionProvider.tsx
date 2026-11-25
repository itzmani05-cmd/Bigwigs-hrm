import { LazyMotion, MotionConfig } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { useReducedMotion } from '@/shared/hooks/useReducedMotion'

const loadFeatures = () => import('./motionFeatures').then((mod) => mod.default)

/**
 * Wraps the app once. Motion components (`m.*`) render immediately and get their animation
 * features in a separate chunk, so the library stays out of the main bundle. reducedMotion
 * follows the system setting ("user") and is forced on by the in-app "Reduce animations" switch.
 */
const MotionProvider = ({ children }: { children: ReactNode }) => {
  const reduced = useReducedMotion()

  // Infinite CSS animations (the live "now" pulse) pause while the tab is hidden.
  useEffect(() => {
    const mark = () => {
      document.documentElement.dataset.tab = document.hidden ? 'hidden' : 'visible'
    }
    mark()
    document.addEventListener('visibilitychange', mark)
    return () => document.removeEventListener('visibilitychange', mark)
  }, [])

  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>{children}</MotionConfig>
    </LazyMotion>
  )
}

export default MotionProvider
