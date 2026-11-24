/**
 * Abstract top-left backdrop for the auth pages: layered flowing shapes in blue and lavender,
 * a few fine curved lines and one faint orange thread, cropped by the top and left viewport
 * edges and faded out toward the centre so the headline stays fully readable. Pure SVG + CSS;
 * each layer drifts on its own very slow loop (stilled under reduced motion).
 */
const AuthArt = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-10 -top-10 h-[30rem] w-[36rem] sm:h-[34rem] sm:w-[42rem] lg:h-[38rem] lg:w-[50rem]"
    style={{
      maskImage: 'radial-gradient(ellipse 90% 90% at 0% 0%, #000 32%, transparent 76%)',
      WebkitMaskImage: 'radial-gradient(ellipse 90% 90% at 0% 0%, #000 32%, transparent 76%)',
    }}
  >
    <svg viewBox="0 0 640 520" preserveAspectRatio="xMinYMin slice" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="art-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-primary)', stopOpacity: 0.3 }} />
          <stop offset="0.6" stopColor="var(--chart-2)" stopOpacity="0.2" />
          <stop offset="1" stopColor="var(--chart-2)" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="art-lav" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="var(--chart-2)" stopOpacity="0.34" />
          <stop offset="1" stopColor="var(--chart-2)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="art-band" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--color-primary)', stopOpacity: 0.22 }} />
          <stop offset="1" stopColor="var(--accent-border)" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="art-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--chart-2)" stopOpacity="0.6" />
          <stop offset="1" stopColor="var(--chart-2)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="art-orange" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="var(--warning-dot)" stopOpacity="0.2" />
          <stop offset="1" stopColor="var(--warning-dot)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Large soft body, cropped by the top and left edges */}
      <g className="auth-art auth-art-a">
        <path d="M-40 -30 H540 C620 60 580 200 450 250 C340 296 250 384 120 364 C20 348 -40 282 -40 200 Z" fill="url(#art-blue)" />
      </g>
      {/* Lavender wash overlapping it along the top */}
      <g className="auth-art auth-art-b">
        <path d="M-40 70 C120 24 262 126 384 94 C476 70 526 12 566 -40 H-40 Z" fill="url(#art-lav)" />
      </g>
      {/* A flowing band crossing the composition */}
      <g className="auth-art auth-art-c">
        <path d="M-40 304 C80 244 200 334 300 262 C380 206 432 122 524 122 L524 154 C444 164 412 244 322 304 C212 378 92 304 -40 354 Z" fill="url(#art-band)" />
      </g>

      {/* Fine curved lines */}
      <g className="auth-art auth-art-b" fill="none" stroke="url(#art-line)" strokeLinecap="round">
        <path d="M-20 150 C140 60 300 230 470 110 S 600 40 690 92" strokeWidth="1" />
        <path d="M-20 210 C160 130 310 290 480 170 S 610 100 700 152" strokeWidth="0.8" />
        <path d="M-20 272 C180 202 330 342 500 232" strokeWidth="0.7" />
        <path d="M-20 92 C100 40 210 120 330 70" strokeWidth="0.7" />
      </g>

      {/* One faint orange thread and its glow, tying in the WorkOS accent */}
      <g className="auth-art auth-art-a">
        <circle cx="262" cy="250" r="52" fill="url(#art-orange)" />
        <path d="M60 -10 C160 92 120 212 262 250" fill="none" stroke="var(--warning-dot)" strokeOpacity="0.4" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    </svg>
  </div>
)

export default AuthArt
