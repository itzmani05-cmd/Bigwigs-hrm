import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const PayrollBreadcrumb = ({ trail }: { trail: string[] }) => (
  <div className="flex items-center gap-1.5 text-caption text-on-surface-variant">
    <Link to="/payroll" className="hover:text-primary">
      Payroll
    </Link>
    {trail.map((item) => (
      <span key={item} className="flex items-center gap-1.5">
        <ChevronRight size={12} />
        <span>{item}</span>
      </span>
    ))}
  </div>
)

export default PayrollBreadcrumb
