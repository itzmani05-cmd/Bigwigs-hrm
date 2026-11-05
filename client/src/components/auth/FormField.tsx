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
            className="flex items-center gap-1 text-sm font-semibold text-on-surface"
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

        <div className="relative -mt-1">
          {icon && (
            <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-outline">{icon}</span>
          )}

          <input
            id={id}
            ref={ref}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? messageId : undefined}
            {...props}
            className={`w-full rounded-none border-0 border-b border-outline-variant bg-transparent py-3 ${icon ? 'pl-8' : 'pl-0'} ${
              rightElement ? 'pr-10' : 'pr-1'
            } text-base text-on-surface placeholder:text-on-surface-variant/60 transition-colors focus:border-primary focus:outline-none focus:ring-0 focus:shadow-[0_1px_0_0_var(--color-primary)] sm:text-sm ${
              className ?? ''
            }`}
          />

          {rightElement && (
            <span className="absolute right-1 top-1/2 -translate-y-1/2">
              {rightElement}
            </span>
          )}
        </div>

        {error ? (
          <p id={messageId} role="alert" className="mt-1.5 text-xs text-danger-text">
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