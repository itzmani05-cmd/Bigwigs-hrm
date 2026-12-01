import logoMark from '@/assets/logoMark.webp'

/** The header lockup: B mark, company name, a thin divider, then "WorkOS". Styled in theme.css. */
const Brand = ({ className = '' }: { className?: string }) => (
  <span role="img" aria-label="Bigwigs WorkOS" className={`app-brand ${className}`}>
    <img src={logoMark} alt="" width={64} height={89} decoding="async" className="app-brand-mark" />
    <span aria-hidden="true" className="app-brand-company">
      Bigwigs<small>Technologies</small>
    </span>
    <span aria-hidden="true" className="app-brand-divider" />
    <span aria-hidden="true" className="app-brand-product">
      Work<em>OS</em>
    </span>
  </span>
)

export default Brand
