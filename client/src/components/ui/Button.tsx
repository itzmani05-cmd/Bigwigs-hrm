import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ButtonSize = 'sm' | 'md'

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-container',
  secondary: 'border border-border-base bg-surface-container-lowest text-on-surface hover:bg-surface-container-low',
  danger: 'bg-danger-text text-on-primary hover:opacity-90',
  ghost: 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
}

const SIZE: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
}

/** The one button look, also usable on links: <Link className={buttonClass()}>. */
export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md') =>
  `inline-flex items-center justify-center gap-1.5 rounded-control font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${SIZE[size]} ${VARIANT[variant]}`

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const Button = ({ variant, size, className = '', type = 'button', ...rest }: ButtonProps) => (
  <button type={type} className={`${buttonClass(variant, size)} ${className}`} {...rest} />
)

export default Button
