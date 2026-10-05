interface UnreadBadgeProps {
  count: number
  size?: 'sm' | 'md'
  className?: string
}

const SIZES = {
  sm: 'min-w-4 h-4 px-1 text-[10px]',
  md: 'min-w-5 h-5 px-1.5 text-[11px]',
}

const UnreadBadge = ({ count, size = 'md', className = '' }: UnreadBadgeProps) => {
  if (count <= 0) return null
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-primary font-bold leading-none text-on-primary ${SIZES[size]} ${className}`}
      aria-label={`${count} unread message${count === 1 ? '' : 's'}`}
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

export default UnreadBadge
