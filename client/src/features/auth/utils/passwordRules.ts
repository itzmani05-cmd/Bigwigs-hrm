import { z } from 'zod'

// Keep in sync with IsNewPassword in server/src/auth/dto/transforms.ts.
const PASSWORD_MIN_LENGTH = 8
const PASSWORD_MAX_LENGTH = 72

export const newPasswordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, `Must be at least ${PASSWORD_MIN_LENGTH} characters.`)
  .max(PASSWORD_MAX_LENGTH, `Must be at most ${PASSWORD_MAX_LENGTH} characters.`)
  .regex(/[A-Za-z]/, 'Must contain a letter.')
  .regex(/\d/, 'Must contain a number.')
