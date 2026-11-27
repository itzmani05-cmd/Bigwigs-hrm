import { Minus, Plus } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Modal } from '@/shared/components/ui/Modal'

/** Side of the square preview the person drags the photo around in. */
const VIEW = 256
/** Side of the picture that gets uploaded. */
const OUTPUT = 512
const MAX_ZOOM = 3
const ARROW_STEP = 12

interface PhotoCropModalProps {
  file: File
  onCancel: () => void
  /** Called with the cropped square image, ready to upload. */
  onConfirm: (cropped: File) => void
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value))

/**
 * Lets the person frame their photo before it is uploaded: drag to move it,
 * slide (or use +/-) to zoom. What is inside the circle is what gets saved.
 */
const PhotoCropModal = ({ file, onCancel, onConfirm }: PhotoCropModalProps) => {
  const imageRef = useRef<HTMLImageElement>(null)
  const drag = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null)
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null)
  const [failed, setFailed] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [saving, setSaving] = useState(false)

  // The temporary URL is made inside the effect, not during render: React StrictMode runs effect
  // cleanups and then re-runs them, which would leave the image on an already-revoked URL.
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file)
    if (imageRef.current) imageRef.current.src = objectUrl
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  // The photo always covers the whole preview at zoom 1, then grows from there.
  const baseScale = natural ? Math.max(VIEW / natural.w, VIEW / natural.h) : 1
  const scale = baseScale * zoom
  const width = natural ? natural.w * scale : VIEW
  const height = natural ? natural.h * scale : VIEW
  const limitX = Math.max(0, (width - VIEW) / 2)
  const limitY = Math.max(0, (height - VIEW) / 2)
  const position = { x: clamp(offset.x, limitX), y: clamp(offset.y, limitY) }

  const changeZoom = (next: number) => {
    const value = Math.max(1, Math.min(MAX_ZOOM, next))
    setZoom(value)
    // Zooming out can leave the photo off-centre past its new edge; pull it back in.
    if (natural) {
      const nextScale = baseScale * value
      const nextLimitX = Math.max(0, (natural.w * nextScale - VIEW) / 2)
      const nextLimitY = Math.max(0, (natural.h * nextScale - VIEW) / 2)
      setOffset((current) => ({ x: clamp(current.x, nextLimitX), y: clamp(current.y, nextLimitY) }))
    }
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, y: event.clientY, startX: position.x, startY: position.y }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    setOffset({
      x: clamp(drag.current.startX + event.clientX - drag.current.x, limitX),
      y: clamp(drag.current.startY + event.clientY - drag.current.y, limitY),
    })
  }
  const endDrag = () => {
    drag.current = null
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-ARROW_STEP, 0],
      ArrowRight: [ARROW_STEP, 0],
      ArrowUp: [0, -ARROW_STEP],
      ArrowDown: [0, ARROW_STEP],
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    setOffset({ x: clamp(position.x + move[0], limitX), y: clamp(position.y + move[1], limitY) })
  }

  const save = () => {
    const image = imageRef.current
    if (!image || !natural) return
    setSaving(true)
    // The preview square maps onto this square of the original picture.
    const sourceSize = VIEW / scale
    const sourceX = (width / 2 - VIEW / 2 - position.x) / scale
    const sourceY = (height / 2 - VIEW / 2 - position.y) / scale

    const canvas = document.createElement('canvas')
    canvas.width = OUTPUT
    canvas.height = OUTPUT
    const context = canvas.getContext('2d')
    if (!context) {
      setSaving(false)
      return
    }
    context.fillStyle = '#ffffff' // transparent PNGs would turn black as a JPEG
    context.fillRect(0, 0, OUTPUT, OUTPUT)
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, sourceX, sourceY, sourceSize, sourceSize, 0, 0, OUTPUT, OUTPUT)
    canvas.toBlob(
      (blob) => {
        setSaving(false)
        if (blob) onConfirm(new File([blob], 'profile-photo.jpg', { type: 'image/jpeg' }))
      },
      'image/jpeg',
      0.9,
    )
  }

  return (
    <Modal
      title="Adjust your photo"
      subtitle="Drag the photo to move it, use the slider to zoom."
      onClose={onCancel}
      widthClassName="max-w-sm"
      dimBackdrop={false}
    >
      <div className="flex flex-col items-center gap-4">
        {failed ? (
          <p className="py-8 text-center text-sm text-danger-text">
            This image could not be opened. Try a different file.
          </p>
        ) : (
          <div
            role="group"
            tabIndex={0}
            aria-label="Photo position. Drag, or use the arrow keys, to move the photo."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
            style={{ width: VIEW, height: VIEW, touchAction: 'none' }}
            className="relative max-w-full cursor-grab select-none overflow-hidden rounded-full bg-on-accent shadow-md ring-4 ring-primary/20 outline-none focus-visible:ring-primary active:cursor-grabbing"
          >
            <img
              ref={imageRef}
              alt=""
              draggable={false}
              onLoad={(event) =>
                setNatural({ w: event.currentTarget.naturalWidth, h: event.currentTarget.naturalHeight })
              }
              onError={() => setFailed(true)}
              style={{
                width,
                height,
                left: (VIEW - width) / 2 + position.x,
                top: (VIEW - height) / 2 + position.y,
              }}
              className="pointer-events-none absolute max-w-none"
            />
          </div>
        )}

        {!failed && (
          <div className="flex w-full items-center gap-3">
            <button
              type="button"
              onClick={() => changeZoom(zoom - 0.25)}
              aria-label="Zoom out"
              className="rounded-control border border-border-base p-1.5 text-on-surface-variant transition hover:bg-surface-container-low"
            >
              <Minus size={16} />
            </button>
            <input
              type="range"
              min={1}
              max={MAX_ZOOM}
              step={0.01}
              value={zoom}
              onChange={(event) => changeZoom(Number(event.target.value))}
              aria-label="Zoom"
              className="w-full accent-primary"
            />
            <button
              type="button"
              onClick={() => changeZoom(zoom + 0.25)}
              aria-label="Zoom in"
              className="rounded-control border border-border-base p-1.5 text-on-surface-variant transition hover:bg-surface-container-low"
            >
              <Plus size={16} />
            </button>
          </div>
        )}

        <div className="flex w-full justify-end gap-2 border-t border-border-base pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="text-body-semibold rounded-control border border-border-base px-4 py-2 text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            disabled={!natural || failed || saving}
            className="text-body-semibold rounded-control bg-primary px-4 py-2 text-on-primary transition hover:bg-primary-container disabled:opacity-60"
          >
            Save photo
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default PhotoCropModal
