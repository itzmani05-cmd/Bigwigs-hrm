import { FileText, Headphones } from 'lucide-react'
import { Card } from '../ui/Card'

const GUIDELINES = [
  'Assets are company property and must be used for official work only.',
  'Keep your assets safe and in good condition.',
  'Report any damage or issues immediately.',
  'Return assets when you leave the company or when requested.',
  'For any asset related queries, contact IT Support.',
]

/** `onContactSupport` opens the "Report an issue" request, which goes to the asset team. */
const InfoCards = ({ onContactSupport }: { onContactSupport: () => void }) => (
  <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
    <Card>
      <div className="flex items-center gap-2">
        <FileText size={18} className="text-on-surface-variant" />
        <h3 className="text-sm font-bold text-on-surface">Asset Guidelines</h3>
      </div>
      <ul className="mt-3 space-y-1.5 text-sm text-on-surface-variant">
        {GUIDELINES.map((line) => (
          <li key={line} className="flex gap-2">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-on-surface-variant" />
            {line}
          </li>
        ))}
      </ul>
    </Card>

    <Card className="border-info/20 bg-info/5">
      <div className="flex items-center gap-2">
        <Headphones size={18} className="text-info-text" />
        <h3 className="text-sm font-bold text-on-surface">Need Help?</h3>
      </div>
      <p className="mt-2 text-sm text-on-surface-variant">
        For any asset related queries or technical support, reach out to our IT team.
      </p>
      <button
        type="button"
        onClick={onContactSupport}
        className="mt-4 w-full rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
      >
        Contact IT Support
      </button>
    </Card>
  </div>
)

export default InfoCards
