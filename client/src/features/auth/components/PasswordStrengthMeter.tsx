import { getPasswordStrength } from '@/features/auth/utils/passwordRules'

const BAR_COLORS = ['bg-border-base', 'bg-danger-text', 'bg-warning-text', 'bg-primary', 'bg-success-text']

const PasswordStrengthMeter = ({ password }: { password: string }) => {
  if (!password) return null
  const { score, label } = getPasswordStrength(password)

  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1 flex-1 rounded-full ${step <= score ? BAR_COLORS[score] : 'bg-border-base'}`}
          />
        ))}
      </div>
      <p className="mt-1 text-xs text-on-surface-variant">Password strength: {label}</p>
    </div>
  )
}

export default PasswordStrengthMeter
