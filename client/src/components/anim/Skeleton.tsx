import { AnimatePresence, m } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeOnly } from '../../lib/motion'

// The shimmer skeletons themselves live in ui/Skeleton (one gradient sweep, 1.2s, set in index.css).
export { Skeleton, SkeletonRegion, SkeletonText, TableSkeleton, CardSkeleton, ListSkeleton } from '../ui/Skeleton'

/**
 * Crossfades a skeleton into the real content (0.2s, one at a time). Build the skeleton at the same
 * size as the content so nothing jumps. `initial` is off, so content that is already loaded when the
 * page opens just appears.
 */
export const Crossfade = ({ loading, skeleton, children, className }: { loading: boolean; skeleton: ReactNode; children: ReactNode; className?: string }) => (
  <AnimatePresence mode="wait" initial={false}>
    {loading ? (
      <m.div key="skeleton" className={className} {...fadeOnly} transition={{ duration: 0.2 }}>
        {skeleton}
      </m.div>
    ) : (
      <m.div key="content" className={className} {...fadeOnly} transition={{ duration: 0.2 }}>
        {children}
      </m.div>
    )}
  </AnimatePresence>
)
