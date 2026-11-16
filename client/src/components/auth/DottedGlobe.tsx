import { useEffect, useRef } from 'react'

const SIZE = 150 // canvas edge in CSS px; the sphere is ~100px, the rings reach out to ~135px
const POINTS = 720 // particles on the sphere surface
const SPIN = 0.2 // radians per second for the globe (about one turn every 31s)
const TILT = 0.42 // axial tilt, so dots arc rather than slide flat

type Rgb = [number, number, number]
const BLUE: Rgb = [84, 120, 250]
const LAVENDER: Rgb = [172, 154, 255]
const WHITE: Rgb = [240, 244, 255]

/** Three thin rings; each one precesses around the globe at its own speed and direction. */
const RINGS = [
  { radius: 1.32, tilt: 1.25, speed: 0.22, color: BLUE, alpha: 0.5, moons: [0.4, 3.5] },
  { radius: 1.22, tilt: 0.55, speed: -0.3, color: LAVENDER, alpha: 0.55, moons: [2.1] },
  { radius: 1.4, tilt: -0.85, speed: 0.16, color: BLUE, alpha: 0.35, moons: [5.0] },
]

/** Evenly spread points on a unit sphere (golden-angle spiral) with a fixed colour, size bias and twinkle phase. */
const buildPoints = () =>
  Array.from({ length: POINTS }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / POINTS
    const r = Math.sqrt(1 - y * y)
    const a = i * Math.PI * (3 - Math.sqrt(5))
    const roll = (i * 7919) % 10
    return {
      x: Math.cos(a) * r,
      y,
      z: Math.sin(a) * r,
      c: roll < 5 ? BLUE : roll < 8 ? LAVENDER : WHITE,
      size: 0.75 + ((i * 31) % 7) / 7,
      phase: (i * 2.399) % (Math.PI * 2),
    }
  })

/** A soft round sprite per colour, so every glowing dot is a cheap drawImage instead of a gradient. */
const makeSprite = (c: Rgb) => {
  const s = document.createElement('canvas')
  s.width = s.height = 32
  const g = s.getContext('2d')
  if (!g) return s
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
  grad.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},1)`)
  grad.addColorStop(0.28, `rgba(${c[0]},${c[1]},${c[2]},0.85)`)
  grad.addColorStop(0.6, `rgba(${c[0]},${c[1]},${c[2]},0.18)`)
  grad.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, 32, 32)
  return s
}

/**
 * A premium dotted 3D globe on a plain 2D canvas (no dependencies, one small draw per frame):
 * 720 glowing particles that twinkle, breathe and turn slowly; three thin orbital rings that
 * precess at different speeds with small particles travelling along them; and a gentle float.
 * Depth reads from size, brightness and ring-segment fade by distance. It is decorative only
 * and stands still (one frame) when reduced motion is requested.
 */
const DottedGlobe = ({ className = '' }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // jsdom has no canvas; skip it there instead of logging "not implemented" for every render.
    if (/jsdom/i.test(navigator.userAgent)) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = SIZE * dpr
    canvas.height = SIZE * dpr
    ctx.scale(dpr, dpr)

    const points = buildPoints()
    const sprites = new Map<Rgb, HTMLCanvasElement>([BLUE, LAVENDER, WHITE].map((c) => [c, makeSprite(c)]))
    const R = SIZE * 0.333
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last = performance.now()
    let spin = 0.7

    const rgba = (c: Rgb, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`
    const glow = (c: Rgb, x: number, y: number, r: number, a: number) => {
      ctx.globalAlpha = a
      ctx.drawImage(sprites.get(c)!, x - r, y - r, r * 2, r * 2)
    }

    /** Point on a ring: circle in its own plane, tilted about X, then precessed about Y. */
    const ringPoint = (ring: (typeof RINGS)[number], angle: number, t: number) => {
      const px = Math.cos(angle) * ring.radius
      const pz = Math.sin(angle) * ring.radius
      const y1 = -pz * Math.sin(ring.tilt)
      const z1 = pz * Math.cos(ring.tilt)
      const psi = t * ring.speed
      const x2 = px * Math.cos(psi) + z1 * Math.sin(psi)
      const z2 = -px * Math.sin(psi) + z1 * Math.cos(psi)
      return { x: x2, y: y1, z: z2 }
    }

    const draw = (t: number) => {
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, SIZE, SIZE)
      // gentle float
      const cx = SIZE / 2 + Math.cos(t * 0.5) * 2
      const cy = SIZE / 2 + Math.sin(t * 0.7) * 3

      const drawRings = (front: boolean) => {
        RINGS.forEach((ring) => {
          const N = 72
          let prev = ringPoint(ring, 0, t)
          for (let i = 1; i <= N; i++) {
            const cur = ringPoint(ring, (i / N) * Math.PI * 2, t)
            const z = (cur.z + prev.z) / 2
            if (z >= 0 === front) {
              const depth = (z / ring.radius + 1) / 2
              ctx.strokeStyle = rgba(ring.color, ring.alpha * (0.2 + depth * 0.8))
              ctx.lineWidth = 0.6 + depth * 0.5
              ctx.beginPath()
              ctx.moveTo(cx + prev.x * R, cy + prev.y * R)
              ctx.lineTo(cx + cur.x * R, cy + cur.y * R)
              ctx.stroke()
            }
            prev = cur
          }
        })
      }
      const drawMoons = (front: boolean) => {
        RINGS.forEach((ring) => {
          ring.moons.forEach((phase, k) => {
            const p = ringPoint(ring, phase + t * (0.7 + k * 0.25) * Math.sign(ring.speed || 1), t)
            if (p.z >= 0 === front) {
              const depth = (p.z / ring.radius + 1) / 2
              glow(WHITE, cx + p.x * R, cy + p.y * R, 3.2 + depth * 2.2, 0.55 + depth * 0.45)
            }
          })
        })
        ctx.globalAlpha = 1
      }

      // back half of the rings and moons, then the globe, then the front half
      drawRings(false)
      drawMoons(false)

      // body: a faint lit sphere so the particles sit on something
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
      body.addColorStop(0, 'rgba(176,190,255,0.24)')
      body.addColorStop(0.7, 'rgba(120,140,255,0.08)')
      body.addColorStop(1, 'rgba(110,130,255,0.2)')
      ctx.fillStyle = body
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fill()

      // particles: turn about Y, tilt about X, project; breathe, twinkle, and shade by depth
      const cs = Math.cos(spin)
      const sn = Math.sin(spin)
      const ct = Math.cos(TILT)
      const st = Math.sin(TILT)
      const projected = points.map((p) => {
        const breathe = 1 + 0.035 * Math.sin(t * 0.9 + p.phase)
        const x1 = (p.x * cs + p.z * sn) * breathe
        const z1 = (-p.x * sn + p.z * cs) * breathe
        const y0 = p.y * breathe
        const y2 = y0 * ct - z1 * st
        const z2 = y0 * st + z1 * ct
        return { x: cx + x1 * R, y: cy + y2 * R, z: z2, p }
      })
      projected.sort((a, b) => a.z - b.z)
      projected.forEach(({ x, y, z, p }) => {
        const depth = (z + 1) / 2
        const twinkle = 0.75 + 0.25 * Math.sin(t * 1.6 + p.phase * 3)
        glow(p.c, x, y, (0.9 + depth * 1.9) * p.size, (0.18 + depth * 0.82) * twinkle)
      })
      ctx.globalAlpha = 1

      drawRings(true)
      drawMoons(true)
    }

    if (reduce) {
      draw(0)
      return
    }
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      spin += dt * SPIN
      draw(now / 1000)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`} style={{ width: SIZE, height: SIZE }}>
      {/* Soft blue/lavender glow behind the globe */}
      <div
        className="absolute inset-[8%] rounded-full blur-2xl"
        style={{ background: 'radial-gradient(circle, rgba(110,130,255,0.38), rgba(176,160,255,0.18) 55%, transparent 75%)' }}
      />
      <canvas ref={ref} className="relative block" style={{ width: SIZE, height: SIZE }} />
    </div>
  )
}

export default DottedGlobe
