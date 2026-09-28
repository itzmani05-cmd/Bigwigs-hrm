// Identity colors come from the categorical palette, never status colors.
const PALETTE = [
  'bg-primary/10 text-primary',
  'bg-secondary/10 text-secondary',
  'bg-tertiary/10 text-tertiary',
  'bg-on-surface-variant/10 text-on-surface-variant',
  'bg-primary-container/15 text-primary',
  'bg-secondary-container/15 text-secondary',
]

const SIZES = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-11 w-11 text-sm',
}

const initialsOf = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()

interface AvatarProps {
  name: string
  /** Picks the palette color; defaults to the name's length so the same name is always the same color. */
  seed?: number
  size?: keyof typeof SIZES
  className?: string
}

const Avatar = ({ name, seed, size = 'md', className = '' }: AvatarProps) => {
  const index = (seed ?? name.length) % PALETTE.length
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-bold ${SIZES[size]} ${PALETTE[index]} ${className}`}
    >
      {initialsOf(name)}
    </span>
  )
}

export default Avatar
