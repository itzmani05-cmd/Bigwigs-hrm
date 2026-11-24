import logo from '../../assets/logo.webp'

/**
 * Full-screen branded loading page: logo centred with a slim progress line
 * sweeping left to right beneath it. Used while the session is re-checked and
 * while the first route chunk downloads.
 */
// The splash can unmount and remount (boot -> route chunk -> session check).
// Deriving the bar's phase from the page clock keeps it gliding continuously
// instead of restarting, so it reads as one loading screen, not several.
const barPhase = () => ({ animationDelay: `-${Math.round(performance.now() % 1400)}ms` })

const SplashScreen = () => (
  <div role="status" aria-live="polite" className="splash-screen">
    <div className="splash-glow" aria-hidden="true" />
    <div className="splash-content">
      <img src={logo} alt="Bigwigs" width={274} height={128} decoding="async" className="splash-logo" />
      <div className="splash-track" aria-hidden="true">
        <div className="splash-bar" style={barPhase()} />
      </div>
    </div>
    <span className="sr-only">Loading...</span>
  </div>
)

export default SplashScreen
