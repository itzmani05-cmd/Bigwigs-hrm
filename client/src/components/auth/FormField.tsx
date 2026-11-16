import { CircleAlert } from 'lucide-react'
import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  required?: boolean
  icon?: ReactNode
  error?: string
  hint?: string
  labelRight?: ReactNode
  rightElement?: ReactNode
}

const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  (
    {
      label,
      required,
      icon,
      error,
      hint,
      labelRight,
      rightElement,
      className,
      id,
      ...props
    },
    ref,
  ) => {
    const messageId = id ? `${id}-message` : undefined

    return (
      <div>
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor={id}
            className="flex items-center gap-1 text-base font-semibold text-on-surface"
          >
            {label}

            {required && (
              <span
                className="text-danger-text"
                title="Required"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </label>

          {labelRight}
        </div>

        <div className="relative mt-1.5">
          {icon && (
            <span className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 ${error ? 'text-danger-text' : 'text-outline'}`}>{icon}</span>
          )}

          <input
            id={id}
            ref={ref}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? messageId : undefined}
            {...props}
            className={`w-full rounded-lg border bg-surface-container-lowest py-3 shadow-sm hover:bg-surface-container-lowest focus:bg-surface-container-lowest ${error ? 'border-danger-text/60 focus:border-danger-text focus:ring-danger-text/15' : 'border-border-base hover:border-outline focus:border-primary focus:ring-primary/15'} ${icon ? 'pl-10' : 'pl-3.5'} ${
              rightElement ? 'pr-11' : 'pr-3.5'
            } text-base text-on-surface placeholder:text-on-surface-variant/50 transition-colors focus:outline-none focus:ring-4 focus:shadow-md ${
              className ?? ''
            }`}
          />

          {rightElement && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2">
              {rightElement}
            </span>
          )}
        </div>

        {error ? (
          <p id={messageId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger-text">
            <CircleAlert size={13} strokeWidth={2} aria-hidden="true" className="shrink-0" />
            {error}
          </p>
        ) : hint ? (
          <p id={messageId} className="mt-1.5 text-xs text-on-surface-variant">
            {hint}
          </p>
        ) : null}
      </div>
    )
  },
)

FormField.displayName = 'FormField'

export default FormField