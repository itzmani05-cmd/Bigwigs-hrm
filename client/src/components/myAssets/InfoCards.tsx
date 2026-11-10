import { CheckCircle2, FileText, Headphones } from 'lucide-react'
import { Card } from '../ui/Card'

// Contacting IT is covered by the help card beside this list, so it isn't repeated here.
const GUIDELINES = [
  'Assets are company property and must be used for official work only.',
  'Keep your assets safe and in good condition.',
  'Report any damage or issues immediately.',
  'Return assets when you leave the company or when requested.',
]

/** `onContactSupport` opens the "Report an issue" request, which goes to the asset team. */
const InfoCards = ({ onContactSupport }: { onContactSupport: () => void }) => (
  <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
    <Card>
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-surface-container-low text-on-surface-variant">
          <FileText size={18} />
        </span>
        <h3 className="text-sm font-bold text-on-surface">Asset Guidelines</h3>
      </div>
      <ul className="mt-4 space-y-2.5 text-sm text-on-surface-variant">
        {GUIDELINES.map((line) => (
          <li key={line} className="flex items-start gap-2.5">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-success-text" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </Card>

    <Card className="flex flex-col justify-between gap-5 border-info/20 bg-info/5">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-info/15 text-info-text">
          <Headphones size={18} />
        </span>
        <div>
          <h3 className="text-sm font-bold text-on-surface">Need help?</h3>
          <p className="mt-1 text-sm text-on-surface-variant">
            For asset queries, damage or technical support, raise a request and our IT team will get back to you.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onContactSupport}
        className="inline-flex items-center justify-center gap-2 self-start rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
      >
        <Headphones size={16} />
        Contact IT Support
      </button>
    </Card>
  </div>
)

export default InfoCards
