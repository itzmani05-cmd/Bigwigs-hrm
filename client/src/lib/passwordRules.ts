import { z } from 'zod'

// Keep in sync with IsNewPassword in server/src/auth/dto/transforms.ts.
export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MAX_LENGTH = 72

export const newPasswordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, `Must be at least ${PASSWORD_MIN_LENGTH} characters.`)
  .max(PASSWORD_MAX_LENGTH, `Must be at most ${PASSWORD_MAX_LENGTH} characters.`)
  .regex(/[A-Za-z]/, 'Must contain a letter.')
  .regex(/\d/, 'Must contain a number.')

export type PasswordStrength = { score: 0 | 1 | 2 | 3 | 4; label: string }

/** A rough 0–4 strength estimate for the meter; the real rules are enforced by newPasswordSchema. */
export const getPasswordStrength = (password: string): PasswordStrength => {
  if (!password) return { score: 0, label: '' }
  let score = 0
  if (password.length >= PASSWORD_MIN_LENGTH) score += 1
  if (password.length >= 12) score += 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1
  const clamped = Math.min(score, 4) as PasswordStrength['score']
  return { score: clamped, label: ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'][clamped] }
}
