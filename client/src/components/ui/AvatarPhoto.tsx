import { useState } from 'react'

/**
 * A photo laid over an initials avatar. The parent must be `relative
 * overflow-hidden rounded-full`; if the image fails to load it hides itself and
 * the initials underneath show through.
 */
const AvatarPhoto = ({ src, alt = '' }: { src: string | null | undefined; alt?: string }) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (!src || failedSrc === src) return null
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}

export default AvatarPhoto
